import { Navbar } from "@/components/Navbar";
import { SceneBackdrop } from "@/components/SceneBackdrop";
import { HeroAndAboutStage } from "@/components/HeroAndAboutStage";
import { TechStack } from "@/components/TechStack";
import { Journey } from "@/components/Journey";
import { Projects } from "@/components/Projects";
import { ProfilesAndCredentials } from "@/components/ProfilesAndCredentials";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-[#1d2bff] focus:px-4 focus:py-2 focus:font-mono-hud focus:text-xs focus:text-white"
      >
        Skip to content
      </a>

      <SceneBackdrop />
      <Navbar />

      <main id="main-content">
        <HeroAndAboutStage />
        <TechStack />
        <Journey />
        <Projects />
        <ProfilesAndCredentials />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
