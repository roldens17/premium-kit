// This file stays for backward compatibility.
// Business data now resolves from the active niche in: src/content/siteContent.ts
import { getActiveNiche } from '../config/siteVariant';
import { buildSiteContent } from '../content/siteContent';

export const BUSINESS = buildSiteContent(getActiveNiche()).business;
