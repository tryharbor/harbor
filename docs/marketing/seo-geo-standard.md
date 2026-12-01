# SEO / GEO standard for every blog post, guide and resource page

Portfolio standard set on Dec 1, 2026. It applies to every product. GEO means getting cited in AI answers: ChatGPT, Gemini, Google AI Mode and Perplexity.

## On every page
1. **Lead with the answer.** The first 2–4 sentences directly answer the page's question in a way an AI engine could quote word for word. Where the site supports it, also put this in front matter as `answer`.
2. **One question per page, in the buyer's words.** The title and H1 match how people ask it ("How do I…", "X vs Y", "Best X for Y", "How much does X cost"). H2s are the follow-up questions.
3. **Facts engines can lift.** Use specific numbers, tables and steps, and date each fact ("checked 2026-12-01"). Name the source with a link. Never invent numbers, quotes or customers.
4. **Original data wherever possible.** Our own numbers get cited most: Parry's npm and KEV stats, Scout's job-market data, Keystyle's real price table, Ghost's Takedown Clock. Each product should publish at least one original-data piece a month.
5. **FAQ section.** 4–6 real follow-up questions, marked up with FAQPage JSON-LD.
6. **Structured data that fits the page:** Article (with author, datePublished, dateModified), HowTo, Product or SoftwareApplication (with offers and real prices), BreadcrumbList. Organization schema with `sameAs` goes site-wide.
7. **Name the entity the same way everywhere.** Same product name and one-line definition on every page, an About page, a named author byline, and a visible "Updated" date.
8. **Comparison and alternatives pages.** "<Competitor> alternatives" and "<Us> vs <Competitor>" with honest tables that say where the competitor is the better pick and disclose that we make the product. These are among the most-cited formats.
9. **Internal links.** Each piece links to the relevant product page and 2–3 related pieces. The product page links back to its best pieces.

## Technical, per site
- Indexable: no stray noindex, canonical tags, and a sitemap that includes the piece.
- The text is in the server-rendered HTML, not only rendered by JavaScript.
- `llms.txt` lists the key pages and guides.
- robots.txt allows the AI crawlers (GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Google-Extended) unless Derek decides otherwise for a product.
- Ping IndexNow on publish where the deploy supports it. Submit the sitemap to Search Console and Bing Webmaster Tools.
- Fast pages, an OG image and a meta description written as the answer.

## Off-site
- List the third-party pages AI answers cite for our target questions (roundups, Reddit threads, review sites, directories). Plan a pitch or listing for each, and get Derek's OK before contacting anyone.

## Measurement
- **Trace** (gettraceapp.com, Derek's own product, available as the "Trace" connector) measures AI-answer visibility and citations.
- Today it tracks only Harbor, with stale competitors (FeedHive, Later).
- Each product should get its own Trace workspace with its target questions and named competitors.
- Its playbooks apply here directly: "FAQ + schema for a page", "Refresh a page", "Product page review" and "Close a gap".

## Pre-publish checklist
- [ ] The answer is in the first 2–4 sentences.
- [ ] Facts are dated and sourced, with no invented numbers.
- [ ] FAQ plus JSON-LD, and the page validates in Google's Rich Results Test.
- [ ] Author byline and updated date.
- [ ] Internal links: product page plus 2–3 related pieces.
- [ ] Included in the sitemap and llms.txt; IndexNow pinged.
- [ ] Added to the content calendar with its status and link.
