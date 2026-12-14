// Turns an image followed by an italic line into a captioned figure:
//
//   ![Alt text](./picture.png)
//   *The caption, which may contain [links](https://example.com).*
const isBlank = (node) => node.type === 'text' && !node.value.trim();
const isElement = (node, tag) => node.type === 'element' && node.tagName === tag;

export const figureCaptions = {
  name: 'figure-captions',
  element: {
    filter: ['p'],
    visit(node, ctx) {
      const children = node.children.filter((child) => !isBlank(child) && !isElement(child, 'br'));
      if (children.length !== 2 || !isElement(children[0], 'img') || !isElement(children[1], 'em')) return;
      ctx.replaceNode(node, {
        type: 'element',
        tagName: 'figure',
        properties: {},
        children: [
          children[0],
          { type: 'element', tagName: 'figcaption', properties: {}, children: [...children[1].children] },
        ],
      });
    },
  },
};
