import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { render } from 'astro:content';
import { authorName, getPosts } from './posts';
import { site } from '../site';

const escape = (text: string) =>
  text.replace(/[<>&"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' })[c]!);

/** RSS 2.0 feed with the full text of the 15 latest posts, like the Ghost feed it replaces. */
export async function renderFeed(base: URL) {
  const container = await AstroContainer.create();
  const posts = (await getPosts()).slice(0, 15);
  const items = await Promise.all(
    posts.map(async (post) => {
      const url = new URL(`/${post.id}/`, base).href;
      const { Content } = await render(post);
      const html = (await container.renderToString(Content))
        .replace(/ (srcset|sizes|style|class|tabindex|data-[\w-]+)="[^"]*"/g, '')
        .replace(/(src|href)="\/(?!\/)/g, `$1="${base.origin}/`)
        .replaceAll(']]>', ']]]]><![CDATA[>');
      const guid = post.data.guid
        ? `<guid isPermaLink="false">${post.data.guid}</guid>`
        : `<guid isPermaLink="true">${url}</guid>`;
      return `    <item>
      <title>${escape(post.data.title)}</title>
      <description>${escape(post.data.description)}</description>
      <link>${url}</link>
      ${guid}
      <dc:creator>${escape(authorName(post.data.author))}</dc:creator>
      <pubDate>${post.data.date.toUTCString()}</pubDate>
      <content:encoded><![CDATA[${html}]]></content:encoded>
    </item>`;
    }),
  );
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escape(site.title)}</title>
    <description>${escape(site.description)}</description>
    <link>${base.href}</link>
    <atom:link href="${new URL('/rss.xml', base)}" rel="self" type="application/rss+xml"/>
${items.join('\n')}
  </channel>
</rss>
`;
}
