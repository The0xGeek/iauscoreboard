import rawData from "@/data/data.json";

export const data = rawData.map((user) => ({
  ...user,
  score: user.activities.reduce((sum, a) => sum + a.points, 0),
}));