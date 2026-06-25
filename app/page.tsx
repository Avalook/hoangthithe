import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { WhoIs } from "@/components/WhoIs";
import { DirectorStatement } from "@/components/DirectorStatement";
import { Timeline } from "@/components/Timeline";
import { FilmGallery } from "@/components/FilmGallery";
import { BehindScenes } from "@/components/BehindScenes";
import { Credits } from "@/components/Credits";
import { Partners } from "@/components/Partners";
import { News } from "@/components/News";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="relative z-10">
        <Hero />
        <WhoIs />
        <DirectorStatement />
        <Timeline />
        <FilmGallery />
        <BehindScenes />
        <Credits />
        <Partners />
        <News />
      </main>
      <Footer />
    </>
  );
}
