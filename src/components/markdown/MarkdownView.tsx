import React from 'react';

/**
 * Minimal Markdown renderer for the subset used in the parcial write-ups:
 * headings, paragraphs, bullet and numbered lists (nested by indentation),
 * tables, code fences, images and horizontal rules. Inline: **bold**, *italic* and `code`.
 */

interface MdListItem {
  text: string;
  children: MdList[];
}

interface MdList {
  ordered: boolean;
  items: MdListItem[];
}

type MdBlock =
  | { t: 'h'; level: number; text: string }
  | { t: 'p'; text: string }
  | { t: 'list'; lists: MdList[] }
  | { t: 'table'; headers: string[]; rows: string[][] }
  | { t: 'code'; text: string }
  | { t: 'img'; alt: string; src: string }
  | { t: 'hr' };

const cells = (line: string) => line.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());

const LIST_RE = /^(\s*)(-|\d+\.)\s+(.*)$/;

interface RawItem {
  indent: number;
  ordered: boolean;
  text: string;
}

/**
 * Builds the lists that start at `start` with the given indentation. A switch between
 * bullets and numbers at the same level starts a new list; deeper items nest under the last item.
 */
const buildLists = (raw: RawItem[], start: number, indent: number): [MdList[], number] => {
  const lists: MdList[] = [];
  let k = start;
  while (k < raw.length && raw[k].indent >= indent) {
    const item = raw[k];
    if (item.indent > indent && lists.length) {
      const parent = lists[lists.length - 1].items;
      const [children, next] = buildLists(raw, k, item.indent);
      parent[parent.length - 1].children.push(...children);
      k = next;
      continue;
    }
    let list = lists[lists.length - 1];
    if (!list || list.ordered !== item.ordered) {
      list = { ordered: item.ordered, items: [] };
      lists.push(list);
    }
    list.items.push({ text: item.text, children: [] });
    k++;
  }
  return [lists, k];
};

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

    if (LIST_RE.test(line)) {
      flush();
      const raw: RawItem[] = [];
      for (; i < lines.length; i++) {
        const m = LIST_RE.exec(lines[i]);
        if (m) raw.push({ indent: m[1].length, ordered: m[2] !== '-', text: m[3] });
        // Indented continuation of the previous item.
        else if (/^\s{2,}\S/.test(lines[i])) raw[raw.length - 1].text += ` ${lines[i].trim()}`;
        else break;
      }
      i--;
      blocks.push({ t: 'list', lists: buildLists(raw, 0, raw[0].indent)[0] });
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

/** "7. ¿Cómo funciona…?" → "p7", so each numbered question can be linked. */
export const headingId = (text: string) => {
  const n = /^(\d+)\./.exec(text);
  return n ? `p${n[1]}` : undefined;
};

const ListView: React.FC<{ list: MdList; nested?: boolean }> = ({ list, nested }) => {
  const Tag = list.ordered ? 'ol' : 'ul';
  return (
    <Tag className={`clase-list${list.ordered ? ' md-ol' : ''}${nested ? ' md-sub' : ''}`}>
      {list.items.map((li, i) => (
        <li key={i}>
          <Inline text={li.text} />
          {li.children.map((c, j) => <ListView key={j} list={c} nested />)}
        </li>
      ))}
    </Tag>
  );
};

export const MdBlockView: React.FC<{ block: MdBlock; images?: Record<string, string> }> = ({ block, images = {} }) => {
  switch (block.t) {
    case 'h':
      return block.level <= 2
        ? <h2><Inline text={block.text} /></h2>
        : <h3 id={headingId(block.text)} className="md-h3"><Inline text={block.text} /></h3>;
    case 'p':
      return <p className="clase-p"><Inline text={block.text} /></p>;
    case 'list':
      return <>{block.lists.map((l, i) => <ListView key={i} list={l} />)}</>;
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
