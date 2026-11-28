import type { MultiStoryItem } from './spanishStoriesData';
import { SPANISH_STORIES } from './spanishStoriesData';
import { FRENCH_STORIES } from './frenchStoriesData';
import { GERMAN_STORIES } from './germanStoriesData';
import { NORDIC_SLAVIC_STORIES } from './nordicSlavicStoriesData';
import type { EditorialArticle } from './editorialContent';

export type { MultiStoryItem };

export const MULTILINGUAL_STORIES: MultiStoryItem[] = [
  ...SPANISH_STORIES,
  ...FRENCH_STORIES,
  ...GERMAN_STORIES,
  ...NORDIC_SLAVIC_STORIES,
];

export const MULTILINGUAL_STORY_FILENAMES: string[] = MULTILINGUAL_STORIES.map(
  (item) => item.filename
);

export const MULTILINGUAL_EDITORIAL_ARTICLES: EditorialArticle[] = MULTILINGUAL_STORIES.map(
  (item) => ({
    ...item.article,
    sentences:
      item.article.sentences && item.article.sentences.length > 0
        ? item.article.sentences
        : item.story.sentences.map((s) => ({
            target: s.target,
            en: s.en,
          })),
  })
);
