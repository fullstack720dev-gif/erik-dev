import { Nav } from "@/components/Nav";
import { ShaderBackground } from "@/components/ShaderBackground";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { Stats } from "@/components/Stats";
import { Journey } from "@/components/Journey";
import { Work } from "@/components/Work";
import { Recognition } from "@/components/Recognition";
import { Contact } from "@/components/Contact";
import { Arcade } from "@/components/Arcade";
import { ClickSparks } from "@/components/ClickSparks";
import { awards, certifications, journey, work } from "@/content/site";
import { BackdropProvider } from "@/components/ChapterBackdrop";

export default function Home() {
  const hasWork = work.length > 0;
  const hasRecognition = awards.length + certifications.length > 0;
  // Sections after the journey are numbered by what's actually shown.
  let n = 2;
  const idx = () => String(++n).padStart(2, "0");
  const workIdx = hasWork ? idx() : "";
  const recIdx = hasRecognition ? idx() : "";
  const playIdx = idx();
  const contactIdx = idx();

  return (
    <>
      <ShaderBackground />
      <ScrollProgress />
      <ClickSparks />
      <BackdropProvider photos={journey.map((j) => j.photo)}>
      <Nav hide={[...(hasWork ? [] : ["work"]), ...(hasRecognition ? [] : ["recognition"])]} />
      <main>
        <Hero />
        <Marquee />
        <Stats />
        <Journey />
        {hasWork && <Work index={workIdx} />}
        {hasRecognition && <Recognition index={recIdx} />}
        <Arcade index={playIdx} />
      </main>
      <Contact index={contactIdx} />
      </BackdropProvider>
    </>
  );
}
