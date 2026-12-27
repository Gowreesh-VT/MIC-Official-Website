import type { LeaderboardEntry } from "@/sanity/lib/content";
import { Medal, Trophy } from "./icons";

const BADGE =
  "inline-block rounded-lg border-[3px] border-black bg-[#A93710] px-4 py-2 font-press-start text-[10px] uppercase leading-normal text-white md:text-xs";
const ROW_COLORS: Record<number, string> = { 1: "bg-[#CBE2FB]", 2: "bg-[#D2FBD2]", 3: "bg-[#FBECD2]" };

/** Highest points first. Equal points share a rank and the next rank is skipped: 1, 2, 2, 4. */
function rankEntries(entries: LeaderboardEntry[]) {
  return [...entries]
    .sort((a, b) => b.points - a.points || a.name.localeCompare(b.name, "en"))
    .map((entry, _, sorted) => ({ ...entry, rank: sorted.findIndex((e) => e.points === entry.points) + 1 }));
}

interface StandingsProps {
  title: string;
  entries: LeaderboardEntry[];
  emptyTitle?: string;
  emptyText?: string;
}

export default function Standings({ title, entries, emptyTitle, emptyText }: StandingsProps) {
  if (entries.length === 0) {
    return (
      <div className="flex flex-col items-center text-center">
        <h2 className={BADGE}>{title}</h2>
        <div className="mt-4 flex w-full flex-col items-center rounded-xl border-[3px] border-black bg-[#FBECD2] px-4 py-8 md:py-10 [@media(max-height:700px)]:py-4">
          <Trophy className="w-16 md:w-20 [@media(max-height:700px)]:w-12" />
          <p className="mt-5 [@media(max-height:700px)]:mt-3 font-press-start text-sm leading-relaxed text-black md:text-lg">{emptyTitle}</p>
          <p className="mt-3 text-balance [@media(max-height:700px)]:mt-1 font-ibm-plex-mono text-sm leading-relaxed text-black md:text-base">
            {emptyText}
          </p>
        </div>
      </div>
    );
  }

  const cell = "border-y-[3px] border-black py-2";
  const first = `${cell} rounded-l-xl border-l-[3px] pl-2 md:pl-5`;
  const last = `${cell} rounded-r-xl border-r-[3px] pr-2 md:pr-5`;

  return (
    <table className="w-full table-fixed border-separate border-spacing-x-0 border-spacing-y-2 font-press-start text-black">
      <caption className="pb-2">
        <span className={BADGE}>{title}</span>
      </caption>
      <colgroup>
        <col className="w-[58px] md:w-[18%]" />
        <col />
        <col className="w-[80px] md:w-[18%]" />
      </colgroup>
      <thead>
        <tr className="bg-[#A93710] text-[10px] uppercase text-white md:text-xs">
          <th scope="col" className={`${first} text-left font-normal`}>
            Rank
          </th>
          <th scope="col" className={`${cell} px-1 text-center font-normal`}>
            Name
          </th>
          <th scope="col" className={`${last} text-right font-normal`}>
            Points
          </th>
        </tr>
      </thead>
      <tbody>
        {rankEntries(entries).map(({ _id, name, points, rank }) => (
          <tr key={_id} className={`text-xs md:text-base ${ROW_COLORS[rank] ?? "bg-white"}`}>
            <td className={first}>
              {rank <= 3 ? (
                <>
                  <span className="sr-only">{rank}</span>
                  <Medal rank={rank} className="w-8" />
                </>
              ) : (
                <span className="flex h-8 min-w-8 items-center md:pl-2">{rank}</span>
              )}
            </td>
            <th scope="row" className={`${cell} px-1 text-center font-ibm-plex-mono text-sm font-semibold leading-snug [overflow-wrap:anywhere] md:font-press-start md:text-base md:font-normal md:leading-normal`}>
              {name}
            </th>
            <td className={`${last} text-right`}>{points}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
