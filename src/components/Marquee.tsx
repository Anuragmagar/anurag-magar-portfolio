import { Asterisk } from './Icons';

interface MarqueeProps {
  items: string[];
  speed?: 'normal' | 'slow' | 'reverse';
}

export function Marquee({ items, speed = 'normal' }: MarqueeProps) {
  const sequence = [...items, ...items];
  return (
    <div className={`marquee marquee--${speed}`} aria-hidden="true" data-cursor-theme="dark">
      <div className="marquee__track">
        {sequence.map((item, index) => (
          <span className="marquee__item" key={`${item}-${index}`}>
            {item}
            <Asterisk className="marquee__star" />
          </span>
        ))}
      </div>
    </div>
  );
}
