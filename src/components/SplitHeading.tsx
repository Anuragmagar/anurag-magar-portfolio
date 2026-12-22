import { Fragment } from 'react';

export interface HeadingPart {
  text: string;
  accent?: boolean;
}

function Words({ text }: { text: string }) {
  const words = text.split(/\s+/).filter(Boolean);
  return (
    <>
      {words.map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          {index > 0 ? ' ' : null}
          <span className="kw">
            <span className="kw__in">{word}</span>
          </span>
        </Fragment>
      ))}
    </>
  );
}

export function SplitHeading({ parts }: { parts: HeadingPart[] }) {
  return (
    <>
      {parts.map((part, index) => (
        <Fragment key={`${part.text}-${index}`}>
          {index > 0 ? ' ' : null}
          {part.accent ? (
            <em>
              <Words text={part.text} />
            </em>
          ) : (
            <Words text={part.text} />
          )}
        </Fragment>
      ))}
    </>
  );
}
