import { getPosts } from './blog';
import { getGuides, TRADES } from './guides';
import { PRICING } from './pricing';
import { COMPARISONS } from './compare';
import { FEATURES, SITE } from './site';
import { USE_CASES } from './use-cases';

/**
 * llms.txt (llmstxt.org): a plain-markdown summary of the site for AI assistants and answer engines. The same facts as
 * the pages, stated plainly, with links to the pages that hold the detail.
 */
export function llmsTxt(): string {
  const posts = getPosts();
  const guides = getGuides();
  return `# Harbor

> ${SITE.description}

Harbor is for people starting a business, especially a local service business such as cleaning, lawn care, dog grooming, photography or a home bakery. You describe the business once (what you sell, who buys it, what it costs, how it looks), and Harbor uses that for everything else: it builds the website or the app, writes the posts, and shows the money coming in. Harbor also publishes free, sourced guides on starting a service business: what it costs, what to charge and how to find the first customers.

Key facts:
- Harbor (opening soon, early pricing): ${PRICING.map((p) => `${p.name} ${p.price}${p.per} (${p.limit.replace(/\.$/, '').replace(/^./, (c: string) => c.toLowerCase())})`).join('; ')}. Priced per business, not per seat; plans include monthly app builds.
- Build: a hosted website written from the business's own details, with a contact form, in one of three designs; or a full app with sign-in, a database and payments, built from a plain description.
- Market: posts written in the business's voice for Instagram, LinkedIn, X and Threads. The owner picks and approves each one; Harbor never posts on its own.
- Money: revenue from Stripe and anything added by hand, spending and runway, per business.
- Guides: every figure in Harbor's guides comes with its source and the date it was checked.

## Product

- [Product overview](${SITE.url}/product): how the pieces fit
${FEATURES.map((f) => `- [${f.name}](${SITE.url}${f.href}): ${f.short}`).join('\n')}

## Use it

- [Pricing](${SITE.url}/pricing): plans per business; FAQ
- [Developers](${SITE.url}/developers): MCP server, tools and scopes, REST API, API keys

## Use cases

${USE_CASES.map((u) => `- [${u.metaTitle}](${SITE.url}/use-cases/${u.slug}): ${u.answer}`).join('\n')}

## Comparisons

${COMPARISONS.map((c) => `- [Harbor vs ${c.name}](${SITE.url}/compare/${c.slug}) (checked ${c.checkedOn}): ${c.answer}`).join('\n') || '- Coming soon'}

## Guides: starting a service business

${guides.map((g) => `- [${g.title}](${SITE.url}/guides/${g.slug}) (${TRADES[g.trade]}, updated ${g.updated}): ${g.answer}`).join('\n')}

## Blog

${posts.map((p) => `- [${p.title}](${SITE.url}/blog/${p.slug}): ${p.description}`).join('\n')}

## Optional

- [Changelog](${SITE.url}/changelog)
- [Full text of this site for language models](${SITE.url}/llms-full.txt)
- [Privacy](${SITE.url}/privacy) · [Terms](${SITE.url}/terms)
`;
}

/** llms.txt plus the full text of every guide and blog post, so an assistant can answer from the source. */
export function llmsFullTxt(): string {
  const posts = getPosts();
  const guides = getGuides();
  return `${llmsTxt()}
---

# Guides in full

${guides.map((g) => `## ${g.title}\n\n${SITE.url}/guides/${g.slug} · published ${g.published} · updated ${g.updated} · ${g.author}\n\n${g.answer}\n\n${g.markdown.trim()}`).join('\n\n---\n\n')}

---

# Blog posts in full

${posts.map((p) => `## ${p.title}\n\n${SITE.url}/blog/${p.slug} · ${p.date} · ${p.author}\n\n${p.markdown.trim()}`).join('\n\n---\n\n')}
`;
}
