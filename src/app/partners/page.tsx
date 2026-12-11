import { getEpisodes } from "@/lib/get-episodes";
import { PartnersClient } from "./PartnersClient";

export default async function PartnersPage() {
  return <PartnersClient episodes={await getEpisodes()} />;
}
