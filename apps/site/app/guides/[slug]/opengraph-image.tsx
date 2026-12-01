import { getGuide, getGuides, KIND_LABEL, TRADES } from '../../../lib/guides';
import { ogCard, OG_SIZE } from '../../../lib/og-card';

// Guides written ahead appear on their date without a deploy (lib/guides.ts).
export const revalidate = 3600;

export const alt = 'Harbor guide';
export const size = OG_SIZE;
export const contentType = 'image/png';

export const generateStaticParams = () => getGuides().map((g) => ({ slug: g.slug }));

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const g = getGuide((await params).slug);
  if (!g) return ogCard({ title: 'Guides for starting a service business' });
  return ogCard({ label: `${TRADES[g.trade]} · ${KIND_LABEL[g.kind]}`, title: g.title, sub: `Every number sourced. Checked ${new Date(`${g.updated}T12:00:00Z`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })}.` });
}
