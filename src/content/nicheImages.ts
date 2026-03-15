import type { NicheImageConfig } from './types';

import plumbingHero from '../assets/niches/plumbing/hero.jpg';
import plumbingGallery from '../assets/niches/plumbing/gallery.jpg';
import hvacHero from '../assets/niches/hvac/hero.jpg';
import hvacGallery from '../assets/niches/hvac/gallery.jpg';
import roofingHero from '../assets/niches/roofing/hero.jpg';
import roofingGallery from '../assets/niches/roofing/gallery.jpg';
import landscapingHero from '../assets/niches/landscaping/hero.jpg';
import landscapingGallery from '../assets/niches/landscaping/gallery.jpg';
import cleaningHero from '../assets/niches/cleaning/hero.jpg';
import cleaningGallery from '../assets/niches/cleaning/gallery.jpg';
import electricianHero from '../assets/niches/electrician/hero.jpg';
import electricianGallery from '../assets/niches/electrician/gallery.jpg';
import handymanHero from '../assets/niches/handyman/hero.jpg';
import handymanGallery from '../assets/niches/handyman/gallery.jpg';
import pestControlHero from '../assets/niches/pest-control/hero.jpg';
import pestControlGallery from '../assets/niches/pest-control/gallery.jpg';
import movingHero from '../assets/niches/moving/hero.jpg';
import movingGallery from '../assets/niches/moving/gallery.jpg';
import pressureWashingHero from '../assets/niches/pressure-washing/hero.jpg';
import pressureWashingGallery from '../assets/niches/pressure-washing/gallery.jpg';

function buildImageConfig(heroImage: string, galleryImage: string): NicheImageConfig {
  return {
    heroImage,
    serviceImages: [heroImage, galleryImage, heroImage, galleryImage, heroImage, galleryImage],
    galleryImages: [galleryImage, heroImage, galleryImage, heroImage],
  };
}

export const plumbingImages = buildImageConfig(plumbingHero, plumbingGallery);
export const hvacImages = buildImageConfig(hvacHero, hvacGallery);
export const roofingImages = buildImageConfig(roofingHero, roofingGallery);
export const landscapingImages = buildImageConfig(landscapingHero, landscapingGallery);
export const cleaningImages = buildImageConfig(cleaningHero, cleaningGallery);
export const electricianImages = buildImageConfig(electricianHero, electricianGallery);
export const handymanImages = buildImageConfig(handymanHero, handymanGallery);
export const pestControlImages = buildImageConfig(pestControlHero, pestControlGallery);
export const movingImages = buildImageConfig(movingHero, movingGallery);
export const pressureWashingImages = buildImageConfig(pressureWashingHero, pressureWashingGallery);
