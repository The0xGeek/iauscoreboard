import { data } from "@/lib/data";
import { slugify } from "@/lib/slugify";
import Link from "next/link";

export default function Home() {
  const sorted = [...data].sort((a, b) => b.score - a.score);

  let rank = 0;
  let lastScore: any = null;
  const ranked = sorted.map((item) => {
    if (item.score !== lastScore) {
      rank += 1;
      lastScore = item.score;
    }
    return { ...item, rank };
  });

  const top1 = ranked.filter((item) => item.rank == 1);
  const top2 = ranked.filter((item) => item.rank == 2);
  const top3 = ranked.filter((item) => item.rank == 3);
  const others = ranked.filter((item) => item.rank > 3 || item.score == 0);

  return (
    <div className="mt-6 w-full px-2 md:px-0 md:w-1/2 flex flex-col gap-5 items-center">
      <div>
        <h1 className="uppercase text-xl font-black">Leaderboard</h1>
      </div>

      <div className="border border-primary-white/10 p-4 mb-8 rounded-2xl w-full flex flex-col gap-2">
        {top1.map(
          (item, _) =>
            item.score > 0 && (
              <Link
                key={slugify(item.name)}
                href={`/user/${slugify(item.name)}`}
                className="flex items-center justify-between bg-[#D4AF37]/25 border border-[#D4AF37] px-4 py-2 rounded-xl"
              >
                <div className="flex items-center gap-4">
                  <span className="text-[#D4AF37] font-bold">{item.rank}</span>
                  <div className="w-8 h-8 rounded-full border border-[#D4AF37] relative">
                    <img
                      src={item.profile}
                      alt={item.name}
                      className="w-full rounded-full"
                    />
                    <img
                      src="/images/1st-medal.png"
                      alt="gold-medal"
                      className="w-4 h-4 absolute bottom-0 right-0 translate-1/4"
                    />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[14px] font-bold">{item.name}</span>
                    <span className="text-[10px] opacity-50">{item.team}</span>
                  </div>
                </div>
                <span className="font-bold text-sm">{item.score}</span>
              </Link>
            ),
        )}

        {top2.map(
          (item, _) =>
            item.score > 0 && (
              <Link
                key={slugify(item.name)}
                href={`/user/${slugify(item.name)}`}
                className="flex items-center justify-between bg-[#BCC6CC]/25 border border-[#BCC6CC] px-4 py-2 rounded-xl"
              >
                <div className="flex items-center gap-4">
                  <span className="text-[#BCC6CC] font-bold">{item.rank}</span>
                  <div className="w-8 h-8 rounded-full border border-[#BCC6CC] relative">
                    <img
                      src={item.profile}
                      alt={item.name}
                      className="w-full rounded-full"
                    />
                    <img
                      src="/images/2nd-medal.png"
                      alt="gold-medal"
                      className="w-4 h-4 absolute bottom-0 right-0 translate-1/4"
                    />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[14px] font-bold">{item.name}</span>
                    <span className="text-[10px] opacity-50">{item.team}</span>
                  </div>
                </div>
                <span className="font-bold text-sm">{item.score}</span>
              </Link>
            ),
        )}

        {top3.map(
          (item, _) =>
            item.score > 0 && (
              <Link
                key={slugify(item.name)}
                href={`/user/${slugify(item.name)}`}
                className="flex items-center justify-between bg-[#CE8946]/25 border border-[#CE8946] px-4 py-2 rounded-xl"
              >
                <div className="flex items-center gap-4">
                  <span className="text-[#CE8946] font-bold">{item.rank}</span>
                  <div className="w-8 h-8 rounded-full border border-[#CE8946] relative">
                    <img
                      src={item.profile}
                      alt={item.name}
                      className="w-full rounded-full"
                    />
                    <img
                      src="/images/3rd-medal.png"
                      alt="gold-medal"
                      className="w-4 h-4 absolute bottom-0 right-0 translate-1/4"
                    />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[14px] font-bold">{item.name}</span>
                    <span className="text-[10px] opacity-50">{item.team}</span>
                  </div>
                </div>
                <span className="font-bold text-sm">{item.score}</span>
              </Link>
            ),
        )}

        {others.map((item, _) => (
          <Link
            key={slugify(item.name)}
            href={`/user/${slugify(item.name)}`}
            className="flex items-center justify-between bg-[#202020]/25 border border-[#202020] px-4 py-2 rounded-xl"
          >
            <div className="flex items-center gap-4">
              <span className="text-[#505050] font-bold">
                {item.score == 0 ? "-" : item.rank}
              </span>
              <img
                src={item.profile}
                alt={item.name}
                className="w-8 h-8 rounded-full"
              />
              <div className="flex flex-col">
                <span className="text-[14px] font-bold">{item.name}</span>
                <span className="text-[10px] opacity-50">{item.team}</span>
              </div>
            </div>
            <span className="font-bold text-sm">{item.score}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
