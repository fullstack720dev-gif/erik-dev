import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { Stats } from "@/components/Stats";
import { Journey } from "@/components/Journey";
import { Work } from "@/components/Work";
import { Contact } from "@/components/Contact";
import { work } from "@/content/site";

export default function Home() {
  const hasWork = work.length > 0;
  return (
    <>
      <Nav showWork={hasWork} />
      <main>
        <Hero />
        <Marquee />
        <Stats />
        <Journey />
        {hasWork && <Work />}
      </main>
      <Contact index={hasWork ? "03" : "02"} />
    </>
  );
}
