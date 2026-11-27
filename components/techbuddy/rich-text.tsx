import { Fragment } from 'react';

// `**bold**` (may contain a lone `*`, e.g. =A1*B1) or a standalone `*italic*`.
const TOKEN = /(\*\*.+?\*\*|(?<!\*)\*[^*\s][^*]*\*(?!\*))/g;

/** Renders lesson/simulation text: `**bold**`, `*italic*` and `\n` line breaks. No raw HTML. */
export function RichText({ text, strongClassName }: { text: string; strongClassName?: string }) {
  return text.split('\n').map((line, i) => (
    <Fragment key={i}>
      {i > 0 && <br />}
      {line.split(TOKEN).map((part, j) => {
        if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
          return (
            <strong key={j} className={strongClassName}>
              {part.slice(2, -2)}
            </strong>
          );
        }
        if (part.startsWith('*') && part.endsWith('*') && part.length > 2) return <em key={j}>{part.slice(1, -1)}</em>;
        return part;
      })}
    </Fragment>
  ));
}
