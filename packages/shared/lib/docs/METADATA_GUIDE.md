# Centralized Metadata Management Guide

## Overview

This application uses a centralized metadata management system where all page metadata (titles, descriptions, keywords, OpenGraph, Twitter cards) is managed from `@/configs/menu.config.tsx`. This ensures consistency across the application and makes it easy to update SEO settings for all pages from a single location.

## Architecture

### Key Components

1. **Type Definitions** (`@/types/menu.type.ts`)
   - `PageMetadata`: Comprehensive metadata interface
   - `OpenGraphMetadata`: Social media sharing metadata
   - `TwitterMetadata`: Twitter card metadata

2. **Configuration** (`@/configs/menu.config.tsx`)
   - Central location for all route metadata
   - Each menu item can have associated `metadata` field

3. **Utilities** (`@/lib/metadata.ts`)
   - `getMetadataForPath()`: Main function to retrieve metadata for a path
   - `getMetadataByPath()`: Finds metadata config by pathname
   - `convertToNextMetadata()`: Converts to Next.js Metadata format
   - `replacePlaceholders()`: Handles dynamic value replacement

4. **Root Layout** (`@/app/layout.tsx`)
   - Site-wide default metadata
   - Template for page titles

## Usage

### Static Pages

For static pages (pages without dynamic parameters), add metadata to your page component:

```typescript
// app/(with-store)/(pages)/patients/page.tsx
import { Metadata } from 'next';
import { getMetadataForPath } from '@/lib/metadata';
import PatientsClient from './patients-client';

export async function generateMetadata(): Promise<Metadata> {
  return getMetadataForPath('/patients');
}

export default function PatientsPage() {
  return <PatientsClient />;
}
```

**Note**: The page component must be a Server Component to use `generateMetadata`. If you need client-side features (hooks, state, etc.), create a separate client component (see example above with `PatientsClient`).

### Dynamic Pages

For dynamic pages (pages with route parameters like `[id]`), fetch data and pass dynamic values:

```typescript
// app/(with-store)/(pages)/patients/[id]/detail/page.tsx
import { Metadata } from 'next';
import { getMetadataForPath } from '@/lib/metadata';

type Props = {
  params: Promise<{ id: string }>;
};

async function getPatientData(id: string) {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/patients/${id}`);
  const data = await response.json();
  return data.data;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const patient = await getPatientData(id);
  
  const patientName = `${patient.first_name} ${patient.last_name}`;
  
  return getMetadataForPath(`/patients/${id}/detail`, {
    patientName, // This will replace {patientName} in the metadata config
    id,
  });
}
```

## Adding Metadata for New Routes

### Step 1: Define Metadata in menu.config.tsx

```typescript
{
  label: 'My New Page',
  to: '/my-new-page',
  icon: <Icon />,
  tags: ['page', 'new'],
  roles: [1, 2, 3],
  metadata: {
    title: 'My New Page | Benchmark',
    description: 'A detailed description of my new page for SEO purposes.',
    keywords: ['keyword1', 'keyword2', 'my page'],
    openGraph: {
      title: 'My New Page',
      description: 'Social media description',
      siteName: 'Benchmark',
      type: 'website',
      images: [
        {
          url: '/images/logo.png',
          width: 1200,
          height: 630,
          alt: 'My New Page'
        }
      ]
    },
    twitter: {
      card: 'summary_large_image',
      title: 'My New Page',
      description: 'Twitter card description'
    }
  }
}
```

### Step 2: Add generateMetadata to Your Page

```typescript
// app/my-new-page/page.tsx
import { Metadata } from 'next';
import { getMetadataForPath } from '@/lib/metadata';

export async function generateMetadata(): Promise<Metadata> {
  return getMetadataForPath('/my-new-page');
}

export default function MyNewPage() {
  return <div>My New Page Content</div>;
}
```

## Dynamic Metadata with Placeholders

For pages with dynamic content, use template placeholders in your metadata config:

### Step 1: Use Placeholders in Config

```typescript
metadata: {
  title: '{patientName} - Patient Details | Benchmark',
  description: 'View detailed information for {patientName}',
  openGraph: {
    title: '{patientName} - Patient Details',
    description: 'Medical records and information for {patientName}'
  }
}
```

### Step 2: Pass Values in generateMetadata

```typescript
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const patient = await fetchPatient(id);
  
  return getMetadataForPath(`/patients/${id}/detail`, {
    patientName: `${patient.first_name} ${patient.last_name}`,
    id: id,
  });
}
```

The utility will automatically replace `{patientName}` with the actual value throughout all metadata fields (title, description, OpenGraph, Twitter).

## Available Metadata Fields

### Core Fields
- `title`: Page title (appears in browser tab and search results)
- `description`: Page description (appears in search results)
- `keywords`: Array of SEO keywords
- `robots`: Robot directives (e.g., "index, follow")
- `canonical`: Canonical URL for the page
- `authors`: Array of author information

### OpenGraph (Social Media)
- `title`: Social media title
- `description`: Social media description
- `url`: Page URL
- `siteName`: Site name
- `type`: Content type ('website', 'article', 'profile')
- `images`: Array of images with url, width, height, alt
- `locale`: Language locale (e.g., 'en_US')

### Twitter Cards
- `card`: Card type ('summary', 'summary_large_image', 'app', 'player')
- `site`: Twitter site handle
- `creator`: Twitter creator handle
- `title`: Twitter card title
- `description`: Twitter card description
- `images`: Array of image URLs

## Best Practices

### 1. SEO-Friendly Titles
- Keep titles under 60 characters
- Include primary keyword near the beginning
- Use consistent branding (e.g., "| Benchmark")

### 2. Meta Descriptions
- Keep between 150-160 characters
- Include primary and secondary keywords naturally
- Write compelling copy that encourages clicks

### 3. Keywords
- Use 5-10 relevant keywords
- Include variations and synonyms
- Don't keyword stuff

### 4. OpenGraph Images
- Use 1200x630px images for best results
- Ensure text is readable when scaled down
- Use relevant, high-quality images

### 5. Dynamic Content
- Always provide fallback metadata
- Fetch data efficiently (consider caching)
- Handle errors gracefully

## Migration Guide

To add metadata to an existing page:

### If Your Page is Already a Server Component

Simply add the `generateMetadata` export:

```typescript
export async function generateMetadata(): Promise<Metadata> {
  return getMetadataForPath('/your-route');
}
```

### If Your Page is a Client Component

1. Rename your page file (e.g., `page.tsx` → `page-client.tsx`)
2. Mark it as a client component with `'use client'`
3. Create a new `page.tsx` as a Server Component
4. Export `generateMetadata` from the Server Component
5. Render the client component from the server component

**Example**:

```typescript
// page.tsx (Server Component)
import { Metadata } from 'next';
import { getMetadataForPath } from '@/lib/metadata';
import YourPageClient from './page-client';

export async function generateMetadata(): Promise<Metadata> {
  return getMetadataForPath('/your-route');
}

export default function YourPage() {
  return <YourPageClient />;
}
```

```typescript
// page-client.tsx (Client Component)
'use client';

// Your existing component code with hooks, state, etc.
export default function YourPageClient() {
  // ... existing code
}
```

## Examples

### Example 1: Simple Static Page

```typescript
// Config
metadata: {
  title: 'Dashboard | Benchmark',
  description: 'View your analytics dashboard',
  keywords: ['dashboard', 'analytics'],
}

// Page
export async function generateMetadata(): Promise<Metadata> {
  return getMetadataForPath('/');
}
```

### Example 2: Dynamic Patient Page

```typescript
// Config
metadata: {
  title: '{patientName} - Patient Details | Benchmark',
  description: 'Medical records for {patientName}',
}

// Page
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const patient = await getPatient(id);
  
  return getMetadataForPath(`/patients/${id}/detail`, {
    patientName: `${patient.first_name} ${patient.last_name}`,
  });
}
```

### Example 3: Page with Custom OpenGraph Image

```typescript
metadata: {
  title: 'Reports | Benchmark',
  description: 'Generate practice reports',
  openGraph: {
    images: [
      {
        url: '/images/reports-og.jpg',
        width: 1200,
        height: 630,
        alt: 'Reports Dashboard'
      }
    ]
  }
}
```

## Troubleshooting

### Metadata Not Showing

1. Ensure page is a Server Component (no `'use client'` directive)
2. Check that route path matches exactly in menu.config.tsx
3. Verify metadata is properly defined in menu.config.tsx
4. Check browser console for errors

### Placeholders Not Replaced

1. Verify placeholder format: `{variableName}` (curly braces)
2. Ensure you're passing the replacement values in `getMetadataForPath()`
3. Check spelling matches exactly

### Build Errors

1. Ensure all async functions are properly awaited
2. Check that `generateMetadata` returns a Promise<Metadata>
3. Verify all imports are correct

## Environment Variables

Set these in your `.env` file:

```env
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
NEXT_PUBLIC_API_URL=https://api.yourdomain.com
```

These are used for canonical URLs and API calls in metadata generation.

## Testing

To verify metadata is working:

1. **During Development**: View page source (Ctrl+U / Cmd+U) and check `<head>` tags
2. **OpenGraph**: Use [OpenGraph Debugger](https://www.opengraph.xyz/)
3. **Twitter Cards**: Use [Twitter Card Validator](https://cards-dev.twitter.com/validator)
4. **Google**: Use [Rich Results Test](https://search.google.com/test/rich-results)

## Summary

✅ All metadata managed from `menu.config.tsx`
✅ Type-safe with TypeScript
✅ Support for dynamic routes with placeholders
✅ Full SEO support (title, description, keywords)
✅ Complete social media support (OpenGraph, Twitter)
✅ Automatic fallbacks for missing metadata
✅ Next.js 13+ App Router compatible

For questions or issues, refer to the [Next.js Metadata Documentation](https://nextjs.org/docs/app/building-your-application/optimizing/metadata).

