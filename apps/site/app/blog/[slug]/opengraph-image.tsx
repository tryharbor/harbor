import { getPost, getPosts } from '../../../lib/blog';
import { ogCard, OG_SIZE } from '../../../lib/og-card';

export const alt = 'Harbor blog post';
export const size = OG_SIZE;
export const contentType = 'image/png';
// Posts written ahead go live on their date (lib/blog.ts), so their images can't all be built at deploy.
export const revalidate = 3600;

export const generateStaticParams = () => getPosts().map((p) => ({ slug: p.slug }));

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const post = getPost((await params).slug);
  if (!post) return ogCard({ title: 'The Harbor blog' });
  return ogCard({ label: 'Blog', title: post.title, sub: post.description });
}
