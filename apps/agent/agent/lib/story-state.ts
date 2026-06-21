import { defineState } from 'eve/context';

export interface StoryState {
  locale: 'en'; // 'he' added in the bilingual phase
  personalization: { name?: string; age?: number; lesson?: string; favoriteAnimal?: string };
  style: string; // illustrator style
  sceneDescription?: string; // perceive_scene — scene + mood, NOT identity/biometric
  premise?: string; // story_architect
  beats?: string[]; // story_architect
  prose?: string; // write_story
  imageUrl?: string; // illustrate — the GENERATED image (safe to keep)
  guardian?: { ok: boolean; issues: string[] };
  revision: number; // feedback-loop counter; hard cap 2
}

// Raw uploaded photo bytes are NEVER stored here. They pass transiently into perceive_scene only.
export const storyState = defineState<StoryState>('photo-to-story.story', () => ({
  locale: 'en',
  personalization: {},
  style: 'soft watercolor storybook',
  revision: 0,
}));
