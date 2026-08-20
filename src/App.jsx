import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import DeveloperShowcase from "./components/DeveloperShowcase";
import FrontendShowcase from "./components/FrontendShowcase";
import WebDeveloperShowcase from "./components/WebDeveloperShowcase";
import StatsSection from "./components/StatsSection";
import DeveloperSearch from "./components/DeveloperSearch";

import AvatarTrust from "./components/AvatarTrust";
import DriftWallSection from "./components/DriftWallSection";
import DriftWall from "./components/DriftWall";
import FAQ from "./components/FAQ";
import ParticleSphere from "./components/ParticleSphere";

import ScrollReveal from "./components/ScrollReveal";
import Footer from "./components/Footer";

import "./App.css";

function App() {
  return (
    <>
      <Navbar />

      <main>

        {/* HERO */}
        <Hero />


        {/* MARQUEE */}
        <ScrollReveal>
          <Marquee />
        </ScrollReveal>


        {/* STATS */}
        <ScrollReveal>
          <StatsSection />
        </ScrollReveal>


        {/* FRONTEND SHOWCASE */}
        <ScrollReveal>
          <FrontendShowcase />
        </ScrollReveal>


        {/* DEVELOPER SHOWCASE */}
        <ScrollReveal>
          <DeveloperShowcase />
        </ScrollReveal>


        {/* WEB DEVELOPER SHOWCASE */}
        <ScrollReveal>
          <WebDeveloperShowcase />
        </ScrollReveal>


        {/* DOMAIN SEARCH */}
        <ScrollReveal>
          <DeveloperSearch />
        </ScrollReveal>


        {/* AVATAR TRUST */}
        <ScrollReveal>
          <AvatarTrust />
        </ScrollReveal>


        {/* DRIFT WALL SECTION */}
        <ScrollReveal>
          <DriftWallSection />
        </ScrollReveal>


        {/* DRIFT WALL */}
        <ScrollReveal>
          <DriftWall />
        </ScrollReveal>


        {/* FAQ */}
        <ScrollReveal>
          <FAQ />
        </ScrollReveal>


        {/* PARTICLE SPHERE */}
        <ScrollReveal>
          <ParticleSphere />
        </ScrollReveal>

        {/* FOOTER */}
        <scrollReveal>

          <Footer />
        </scrollReveal>

      </main>
    </>
  );
}

export default App;