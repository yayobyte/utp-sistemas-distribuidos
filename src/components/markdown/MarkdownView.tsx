import React from 'react';

/**
 * Minimal Markdown renderer for the subset used in the parcial write-ups:
 * headings, paragraphs, bullet lists (one nested level), tables, code fences,
 * images and horizontal rules. Inline: **bold**, *italic* and `code`.
 */

type MdBlock =
  | { t: 'h'; level: number; text: string }
  | { t: 'p'; text: string }
  | { t: 'ul'; items: { text: string; sub: string[] }[] }
  | { t: 'table'; headers: string[]; rows: string[][] }
  | { t: 'code'; text: string }
  | { t: 'img'; alt: string; src: string }
  | { t: 'hr' };

const cells = (line: string) => line.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());

export const parseMarkdown = (src: string): MdBlock[] => {
  const lines = src.replace(/\r/g, '').split('\n');
  const blocks: MdBlock[] = [];
  let para: string[] = [];
  const flush = () => {
    if (para.length) blocks.push({ t: 'p', text: para.join(' ') });
    para = [];
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const last = blocks[blocks.length - 1];

    if (!line.trim()) { flush(); continue; }

    if (line.startsWith('```')) {
      flush();
      const code: string[] = [];
      while (++i < lines.length && !lines[i].startsWith('```')) code.push(lines[i]);
      blocks.push({ t: 'code', text: code.join('\n') });
      continue;
    }

    const heading = /^(#{1,6})\s+(.*)$/.exec(line);
    if (heading) { flush(); blocks.push({ t: 'h', level: heading[1].length, text: heading[2] }); continue; }

    const img = /^!\[([^\]]*)\]\(([^)]+)\)$/.exec(line.trim());
    if (img) { flush(); blocks.push({ t: 'img', alt: img[1], src: img[2] }); continue; }

    if (/^-{3,}$/.test(line.trim())) { flush(); blocks.push({ t: 'hr' }); continue; }

    if (line.trimStart().startsWith('|')) {
      flush();
      const rows: string[][] = [];
      for (; i < lines.length && lines[i].trimStart().startsWith('|'); i++) {
        if (!/^\|?[\s|:-]+\|?$/.test(lines[i].trim())) rows.push(cells(lines[i]));
      }
      i--;
      const [headers, ...body] = rows;
      blocks.push({ t: 'table', headers, rows: body });
      continue;
    }

    const item = /^(\s*)- (.*)$/.exec(line);
    if (item) {
      flush();
      const nested = item[1].length >= 2;
      if (last?.t === 'ul' && (nested || !para.length)) {
        if (nested && last.items.length) last.items[last.items.length - 1].sub.push(item[2]);
        else last.items.push({ text: item[2], sub: [] });
      } else {
        blocks.push({ t: 'ul', items: [{ text: item[2], sub: [] }] });
      }
      continue;
    }

    // Indented continuation of the previous list item.
    if (/^\s{2,}\S/.test(line) && last?.t === 'ul') {
      const li = last.items[last.items.length - 1];
      li.text += ` ${line.trim()}`;
      continue;
    }

    para.push(line.trim());
  }
  flush();
  return blocks;
};

export const Inline: React.FC<{ text: string }> = ({ text }) => (
  <>
    {text.split(/(\*\*[^*]+\*\*|`[^`]+`|\*[^*\s][^*]*\*)/g).map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) return <strong key={i}><Inline text={part.slice(2, -2)} /></strong>;
      if (part.startsWith('`') && part.endsWith('`')) return <code key={i}>{part.slice(1, -1)}</code>;
      if (part.length > 2 && part.startsWith('*') && part.endsWith('*')) return <em key={i}>{part.slice(1, -1)}</em>;
      return <React.Fragment key={i}>{part}</React.Fragment>;
    })}
  </>
);

export const MdBlockView: React.FC<{ block: MdBlock; images?: Record<string, string> }> = ({ block, images = {} }) => {
  switch (block.t) {
    case 'h':
      return block.level <= 2 ? <h2><Inline text={block.text} /></h2> : <h3 className="md-h3"><Inline text={block.text} /></h3>;
    case 'p':
      return <p className="clase-p"><Inline text={block.text} /></p>;
    case 'ul':
      return (
        <ul className="clase-list">
          {block.items.map((li, i) => (
            <li key={i}>
              <Inline text={li.text} />
              {li.sub.length > 0 && (
                <ul className="clase-list md-sub">
                  {li.sub.map((s, j) => <li key={j}><Inline text={s} /></li>)}
                </ul>
              )}
            </li>
          ))}
        </ul>
      );
    case 'table':
      return (
        <div className="clase-table-wrap">
          <table className="clase-table">
            <thead><tr>{block.headers.map((h, i) => <th key={i}><Inline text={h} /></th>)}</tr></thead>
            <tbody>
              {block.rows.map((row, i) => (
                <tr key={i}>{row.map((c, j) => <td key={j}><Inline text={c} /></td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case 'code':
      return <pre className="md-pre"><code>{block.text}</code></pre>;
    case 'img':
      return <img className="md-img" src={images[block.src] ?? block.src} alt={block.alt} />;
    case 'hr':
      return null;
  }
};

/** Splits blocks into sections at each level-2 heading. */
export const groupSections = (blocks: MdBlock[]) => {
  const sections: { heading?: string; blocks: MdBlock[] }[] = [];
  for (const b of blocks) {
    if (b.t === 'h' && b.level === 1) continue;
    if (b.t === 'h' && b.level === 2) sections.push({ heading: b.text, blocks: [] });
    else if (sections.length) sections[sections.length - 1].blocks.push(b);
    else sections.push({ blocks: [b] });
  }
  return sections;
};
