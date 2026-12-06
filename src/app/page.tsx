import { ArcadeBrowser } from "@/components/arcade/arcade-browser";
import { getGames } from "@/lib/games";

export default async function HomePage() {
  const games = await getGames();

  return <ArcadeBrowser games={games} />;
}
