/**
 * SPONSOR / AD CONFIGURATION & MOCK DATA
 *
 * Designed to provide a pleasant, non-intrusive learner experience:
 * 1. Aesthetic: Clean cards matching Impara's palette (no flashy popups or banners).
 * 2. Educational: Bilingual feature allows learners to translate the ad into their
 *    Target Language and even listen to pronunciation!
 * 3. Easy Substitution: Set USE_REAL_ADS = true and provide your AdSense Publisher ID
 *    to switch to live network ads when ready.
 */

export interface SponsorAdItem {
  id: string;
  brand: string;
  category: string;
  headlineEn: string;
  descriptionEn: string;
  ctaTextEn: string;
  link: string;
  icon: 'coffee' | 'plane' | 'headphones' | 'book';
  // Bilingual translations for learning languages
  translations: Record<string, {
    headline: string;
    description: string;
    ctaText: string;
  }>;
}

export const AD_CONFIG = {
  // Real Google AdSense configuration (Auto Ads & verified head script)
  USE_REAL_ADS: true,
  ADSENSE_CLIENT_ID: 'ca-pub-8750963077643989',
  ADSENSE_SLOT_SIDEBAR: '',
  ADSENSE_SLOT_INCONTENT: '',
  ADSENSE_SLOT_MOBILE: '',

  ENABLE_BILINGUAL_LEARNING_ADS: true,
};

export const SAMPLE_SPONSORS: SponsorAdItem[] = [];

