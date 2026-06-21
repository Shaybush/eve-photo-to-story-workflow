/**
 * Theme Validation Utility
 *
 * Dev-time utility that checks a CSS string against the theme contract
 * and reports missing/extra variables.
 */

import { THEME_CONTRACT, getAllCategories } from './theme-contract';
import { REQUIRED_CSS_VARIABLES } from './token-inventory';

/** Result object returned by theme validation. */
export interface ThemeValidationResult {
  valid: boolean;
  missing: string[];
  extra: string[];
  found: string[];
  coverage: number;
  byCategory: Record<string, { missing: string[]; found: string[] }>;
}

/** Extracts all CSS variable declarations (e.g. `--var-name: value;`) from a CSS string. */
function extractCSSVariables(cssString: string): string[] {
  const matches = cssString.match(/--[\w-]+(?=\s*:)/g);
  return matches ? [...new Set(matches)] : [];
}

/** Validates a CSS string against the theme contract, returning missing/extra variables and coverage. */
export function validateTheme(cssString: string): ThemeValidationResult {
  const foundVariables = extractCSSVariables(cssString);
  const foundSet = new Set(foundVariables);
  const requiredSet = new Set(REQUIRED_CSS_VARIABLES);

  const missing = REQUIRED_CSS_VARIABLES.filter(v => !foundSet.has(v));
  const found = REQUIRED_CSS_VARIABLES.filter(v => foundSet.has(v));
  const extra = foundVariables.filter(v => !requiredSet.has(v));

  const coverage = REQUIRED_CSS_VARIABLES.length > 0
    ? Math.round((found.length / REQUIRED_CSS_VARIABLES.length) * 100)
    : 0;

  const byCategory: Record<string, { missing: string[]; found: string[] }> = {};
  for (const category of getAllCategories()) {
    const categoryVars = THEME_CONTRACT[category];
    byCategory[category] = {
      missing: categoryVars.filter(v => !foundSet.has(v)),
      found: categoryVars.filter(v => foundSet.has(v)),
    };
  }

  return { valid: missing.length === 0 && extra.length === 0, missing, extra, found, coverage, byCategory };
}

/** Formats a validation result into a human-readable report with status, coverage, and category breakdown. */
export function formatValidationReport(result: ThemeValidationResult): string {
  const lines: string[] = [];
  const divider = '═══════════════════════════════════════════════════════════';
  const subDivider = '─────────────────────────────────────────────────────────';

  lines.push(divider, '  THEME VALIDATION REPORT', divider, '');

  const status = result.valid ? '✓ VALID' : '✗ INVALID';
  lines.push(`Status: ${status}`);
  lines.push(`Coverage: ${result.coverage}% (${result.found.length}/${REQUIRED_CSS_VARIABLES.length} variables)`);
  lines.push('');

  if (result.missing.length > 0) {
    lines.push(`Missing Variables (${result.missing.length}):`, subDivider);
    for (const varName of result.missing) {
      lines.push(`  ✗ ${varName}`);
    }
    lines.push('');
  }

  if (result.extra.length > 0) {
    lines.push(`Extra Variables (${result.extra.length}):`, subDivider);
    for (const varName of result.extra) {
      lines.push(`  ! ${varName}`);
    }
    lines.push('');
  }

  lines.push('Category Breakdown:', subDivider);
  for (const category of getAllCategories()) {
    const categoryResult = result.byCategory[category];
    if (!categoryResult) continue;

    const { found, missing } = categoryResult;
    const total = found.length + missing.length;
    const percent = total > 0 ? Math.round((found.length / total) * 100) : 0;
    const icon = missing.length === 0 ? '✓' : '✗';

    lines.push(`  ${icon} ${category}: ${found.length}/${total} (${percent}%)`);
    for (const varName of missing) {
      lines.push(`      - ${varName}`);
    }
  }

  lines.push('', divider);
  return lines.join('\n');
}
