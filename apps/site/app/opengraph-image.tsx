import { ogCard, OG_SIZE } from '../lib/og-card';
import { SITE } from '../lib/site';

export const alt = `Harbor: ${SITE.tagline}`;
export const size = OG_SIZE;
export const contentType = 'image/png';

export default function OpengraphImage() {
  return ogCard({ title: `${SITE.tagline}.`, sub: SITE.description });
}
