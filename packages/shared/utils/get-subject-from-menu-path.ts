import { menuPathToSubject } from '../configs/menu.config';
import { Subjects } from '../lib/ability';

export function getSubjectFromPath(path: string): Subjects | null {
	if (menuPathToSubject[path]) {
		return menuPathToSubject[path] as Subjects;
	}

	for (const [pattern, subject] of Object.entries(menuPathToSubject)) {
		const prefix = pattern.split(':id')[0];
		if (pattern.includes(':id') && prefix && path.startsWith(prefix)) {
			return subject as Subjects;
		}
	}

	return null;
}
