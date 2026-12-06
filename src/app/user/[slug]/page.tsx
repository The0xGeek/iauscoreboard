import { data } from "@/lib/data";
import { slugify } from "@/lib/slugify";
import Link from "next/link";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return data.map((user) => ({ slug: slugify(user.name) }));
}

export default async function UserPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const user = data.find((u) => slugify(u.name) === slug);
  if (!user) notFound();

  const sorted = [...data].sort((a, b) => b.score - a.score);
  let rank = 0;
  let lastScore: number | null = null;
  let userRank = 0;
  for (const item of sorted) {
    if (item.score !== lastScore) {
      rank += 1;
      lastScore = item.score;
    }
    if (slugify(item.name) === slug) {
      userRank = rank;
      break;
    }
  }

  return (
    <div className="mt-10 w-full px-2 md:px-0 md:w-1/2 flex flex-col items-center">
      <div className="flex flex-col items-center gap-4">
        <img
          src={user.profile}
          alt={user.name}
          className="w-24 h-24 rounded-full"
        />
        <div className="flex flex-col items-center">
          <h1 className="text-xl font-black">{user.name}</h1>
          <span className="opacity-50 text-xs">{user.team}</span>
        </div>
      </div>

      <div className="flex gap-8 mt-4">
        <div className="flex flex-col items-center">
          <span className="text-2xl font-bold">
            {user.score > 0 ? userRank : "-"}
          </span>
          <span className="text-xs opacity-50">Rank</span>
        </div>
        <div className="flex flex-col items-center">
          <span className="text-2xl font-bold">{user.score}</span>
          <span className="text-xs opacity-50">Score</span>
        </div>
      </div>

      <div className="w-full flex flex-col gap-2 mt-10">
        <h2 className="text-lg font-bold">Activities</h2>

        {user.activities.length === 0 ? (
          <div className="flex items-center justify-between rounded-2xl p-4 bg-[#202020]/25 border border-[#202020]">
            <p className="opacity-50 text-sm">No activities yet.</p>
          </div>
        ) : (
          [...user.activities]
            .sort((a, b) => b.date.localeCompare(a.date))
            .map((activity, index) => {
              const isPositive = activity.points > 0;
              const isNegative = activity.points < 0;

              return (
                <div
                  key={index}
                  className={`flex items-center justify-between rounded-2xl px-4 py-2 bg-[#202020]/25 border border-[#202020]`}
                >
                  <div className="flex flex-col">
                    <span className="text-[14px]">{activity.title}</span>
                    <span className="text-[10px] opacity-50">
                      {new Date(activity.date).toLocaleDateString(
                        "fa-IR-u-nu-latn",
                      )}
                    </span>
                  </div>

                  <span
                    className={`text-xs font-bold ${isPositive ? "text-green-500" : isNegative ? "text-red-500" : ""}`}
                  >
                    {isPositive ? `+${activity.points}` : activity.points}{" "}
                    <span className="font-normal">points</span>
                  </span>
                </div>
              );
            })
        )}
      </div>

      <Link href={"/"} className="mt-10">
        ← Leaderboard
      </Link>
    </div>
  );
}
