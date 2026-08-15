import { useEffect, useState } from "react";
import { formatDate, formatTime } from "../utils/format";

interface Props {
  query: string;
  onQueryChange: (v: string) => void;
}

export function Header({ query, onQueryChange }: Props) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 30_000);
    return () => clearInterval(id);
  }, []);

  return (
    <header className="flex flex-col gap-4 px-6 pt-6 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="font-display text-2xl font-semibold text-espresso-900">
          Amber &amp; Oak
        </h1>
        <p className="text-sm text-espresso-500">
          {formatDate(now)} · {formatTime(now)}
        </p>
      </div>

      <div className="relative w-full sm:w-80">
        <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-espresso-300">
          ⌕
        </span>
        <input
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Search menu…"
          className="w-full rounded-full border border-espresso-100 bg-white py-2.5 pl-10 pr-4 text-sm text-espresso-900 shadow-card placeholder:text-espresso-300 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
        />
      </div>
    </header>
  );
}
