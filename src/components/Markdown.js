import Link from 'next/link';

// Renders the small Markdown subset described in content/README.md. It builds React
// elements only, so nothing in a content file is ever treated as HTML.
const INLINE = /(\[[^\]]+\]\([^)\s]+\)|\*\*[^*]+\*\*|\*[^*\s][^*]*\*)/g;

function inline(text) {
  return text.split(INLINE).map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
    if (link) {
      const [, label, href] = link;
      return href.startsWith('/') ? (
        <Link key={i} href={href} prefetch={false}>{inline(label)}</Link>
      ) : (
        <a key={i} href={href} target="_blank" rel="noopener noreferrer">{inline(label)}</a>
      );
    }
    if (/^\*\*.+\*\*$/.test(part)) return <strong key={i}>{inline(part.slice(2, -2))}</strong>;
    if (/^\*[^*]+\*$/.test(part)) return <em key={i}>{part.slice(1, -1)}</em>;
    return part.replace(/\\([|*_])/g, '$1');
  });
}

const cells = (line) => line.replace(/^\||\|$/g, '').split(/(?<!\\)\|/).map((c) => c.trim());
const BLOCK_START = /^(#{2,3} |```|\||> |- |\d+\. )/;

function parse(source) {
  const lines = source.split('\n');
  const blocks = [];
  let i = 0;
  const take = (pattern) => {
    const taken = [];
    while (i < lines.length && pattern.test(lines[i])) taken.push(lines[i++]);
    return taken;
  };

  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) i++;
    else if (line.startsWith('```')) {
      const verse = [];
      for (i++; i < lines.length && !lines[i].startsWith('```'); i++) verse.push(lines[i]);
      i++;
      blocks.push({ type: 'verse', text: verse.join('\n') });
    } else if (/^#{2,3} /.test(line)) {
      blocks.push({ type: line.startsWith('###') ? 'h3' : 'h2', text: line.replace(/^#+ /, '') });
      i++;
    } else if (line.startsWith('|')) {
      const rows = take(/^\|/).filter((l) => !/^[|\s:-]+$/.test(l)).map(cells);
      blocks.push({ type: 'table', head: rows[0], rows: rows.slice(1) });
    } else if (line.startsWith('> ')) {
      blocks.push({ type: 'quote', text: take(/^> ?/).map((l) => l.replace(/^> ?/, '')).join(' ') });
    } else if (line.startsWith('- ')) {
      blocks.push({ type: 'ul', items: take(/^- /).map((l) => l.slice(2)) });
    } else if (/^\d+\. /.test(line)) {
      blocks.push({ type: 'ol', items: take(/^\d+\. /).map((l) => l.replace(/^\d+\. /, '')) });
    } else {
      const text = [line];
      for (i++; i < lines.length && lines[i].trim() && !BLOCK_START.test(lines[i]); i++) text.push(lines[i]);
      blocks.push({ type: 'p', text: text.join(' ') });
    }
  }
  return blocks;
}

function Block({ block }) {
  switch (block.type) {
    case 'h2':
      return <h2>{inline(block.text)}</h2>;
    case 'h3':
      return <h3>{inline(block.text)}</h3>;
    case 'verse':
      return <pre className="prose-verse">{block.text}</pre>;
    case 'quote':
      return <blockquote>{inline(block.text)}</blockquote>;
    case 'ul':
    case 'ol': {
      const List = block.type;
      return <List>{block.items.map((item, i) => <li key={i}>{inline(item)}</li>)}</List>;
    }
    case 'table':
      return (
        <div className="prose-table">
          <table>
            <thead>
              <tr>{block.head.map((c, i) => <th key={i}>{inline(c)}</th>)}</tr>
            </thead>
            <tbody>
              {block.rows.map((row, r) => (
                <tr key={r}>{row.map((c, i) => <td key={i}>{inline(c)}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    default:
      return <p>{inline(block.text)}</p>;
  }
}

export default function Markdown({ source }) {
  return (
    <div className="prose">
      {parse(source).map((block, i) => <Block key={i} block={block} />)}
    </div>
  );
}
