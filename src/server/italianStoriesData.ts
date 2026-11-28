import { ItalianStoryItem, ITALIAN_STORIES_A1_B1 } from './italianStoriesA1B1';
import { ITALIAN_STORIES_B1_C2 } from './italianStoriesB1C2';
import type { EditorialArticle } from './editorialContent';

export type { ItalianStoryItem };

export const FIFTY_ITALIAN_STORIES: ItalianStoryItem[] = [
  ...ITALIAN_STORIES_A1_B1,
  ...ITALIAN_STORIES_B1_C2,
];

export const FIFTY_ITALIAN_STORY_FILENAMES: string[] = FIFTY_ITALIAN_STORIES.map(
  (item) => item.filename
);

export const FIFTY_ITALIAN_EDITORIAL_ARTICLES: EditorialArticle[] = FIFTY_ITALIAN_STORIES.map(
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
