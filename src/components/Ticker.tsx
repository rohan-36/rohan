
import { useState, useEffect } from "react";

type TickerProps = {
  items: string[];
};

export function Ticker({ items }: TickerProps) {
  const [tickerItems, setTickerItems] = useState<string[]>(items);

  useEffect(() => {
    // This ensures the ticker always has enough items to fill the screen width
    if (items.length > 0) {
      // Duplicate items to create an infinite loop effect
      const repeatedItems = [...items, ...items, ...items];
      setTickerItems(repeatedItems);
    }
  }, [items]);

  if (items.length === 0) return null;

  return (
    <div className="w-full bg-secondary/50 dark:bg-secondary/20 py-2 mt-[72px] overflow-hidden">
      <div className="ticker-container">
        <div className="ticker-content">
          {tickerItems.map((item, i) => (
            <span key={i} className="mx-6 text-sm font-medium">
              {item}
            </span>
          ))}
        </div>
        <div className="ticker-content" aria-hidden="true">
          {tickerItems.map((item, i) => (
            <span key={i} className="mx-6 text-sm font-medium">
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
