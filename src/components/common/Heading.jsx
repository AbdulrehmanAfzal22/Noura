import {Children, Fragment, cloneElement, isValidElement} from 'react';

const lastWord = /\S*[\p{L}\p{N}]\S*(?=\s|$)(?![\s\S]*[\p{L}\p{N}])/u;

function highlightLastWord(children) {
  const nodes = Children.toArray(children);

  for (let index = nodes.length - 1; index >= 0; index -= 1) {
    const node = nodes[index];

    if (typeof node === 'string' || typeof node === 'number') {
      const text = String(node);
      const match = text.match(lastWord);
      if (!match) continue;
      const end = match.index + match[0].length;
      nodes[index] = <Fragment key={index}>
        {text.slice(0, match.index)}
        <span className="heading-highlight">{match[0]}</span>
        {text.slice(end)}
      </Fragment>;
      return nodes;
    }

    if (!isValidElement(node) || node.props['aria-hidden'] === true || node.props['aria-hidden'] === 'true'
      || (typeof node.type !== 'string' && node.type !== Fragment)) continue;

    const nested = highlightLastWord(node.props.children);
    if (nested) {
      nodes[index] = cloneElement(node, {}, nested);
      return nodes;
    }
  }

  return null;
}

export default function Heading({as: Tag, children, ...props}) {
  return <Tag {...props}>{highlightLastWord(children) ?? children}</Tag>;
}
