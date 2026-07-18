import React, { useEffect, useState } from "react";
import { Github } from "lucide-react";

interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export default function GithubActivity({ username }: { username: string }) {
  const [days, setDays] = useState<ContributionDay[]>([]);
  const [total, setTotal] = useState<number | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch(`https://github-contributions-api.jogruber.de/v4/${username}?y=last`)
      .then((res) => res.json())
      .then((data) => {
        setDays(data.contributions.slice(-364));
        const totalCount = Object.values(data.total as Record<string, number>).reduce((a, b) => a + b, 0);
        setTotal(totalCount);
      })
      .catch(() => setError(true));
  }, [username]);

  const levelClass = ["bg-[#1D232B]/40", "bg-[#0E4429]", "bg-[#006D32]", "bg-[#26A641]", "bg-[#39D353]"];

  return (
    <div className="bg-[#11161C]/30 border border-border-custom p-5 rounded-lg space-y-4">
      <div className="flex items-center justify-between font-mono text-xs">
        <span className="text-text-custom font-semibold flex items-center">
          <Github className="w-4 h-4 mr-1.5 text-muted-custom" />
          GitHub Activity
        </span>
        <span className="text-success-custom text-[11px] font-bold">
          {error ? "unavailable" : total !== null ? `${total} contributions` : "loading..."}
        </span>
      </div>

      <div className="space-y-1 select-none">
        <div className="grid grid-cols-12 gap-1">
          {days.slice(-48).map((d, i) => (
            <div
              key={i}
              className={`aspect-square rounded-sm ${levelClass[d.level]} transition duration-300 hover:scale-125`}
              title={`${d.count} contributions on ${d.date}`}
            />
          ))}
        </div>
        <div className="flex items-center justify-between text-[8px] font-mono text-muted-custom pt-1">
          <span>Recent activity</span>
          <div className="flex items-center space-x-1">
            <span>Less</span>
            {levelClass.map((c, i) => <span key={i} className={`w-2 h-2 rounded-sm ${c}`} />)}
            <span>More</span>
          </div>
        </div>
      </div>
    </div>
  );
}