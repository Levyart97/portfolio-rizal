import { OrbitHero } from "@/components/ui/orbit-cards-hero";
import { FloatingNav, HeroMenu } from "@/components/ui/floating-nav";
import { ScrollProgress } from "@/components/ui/scroll-progress";
import { About, Contact, Credentials, Experience, MobileHero, Projects, Skills } from "@/components/portfolio/sections";
import { navLinks, profile } from "@/components/portfolio/data";
import { Download } from "lucide-react";

export default function Home() {
  return (
    <main className="overflow-x-clip">
      <ScrollProgress />
      <FloatingNav links={navLinks} />

      {/* Desktop/tablet: the orbit hero. Phones get <MobileHero/> instead. */}
      <div className="hidden md:block">
        <OrbitHero
          brand={profile.short}
          navItems={[
            { label: "About", href: "#about" },
            { label: "Experience", href: "#experience" },
            { label: "Projects", href: "#projects" },
            { label: "Contact", href: "#contact" },
          ]}
          menu={<HeroMenu links={navLinks.filter((l) => l.id !== "contact")} />}
          appLabel="Contact me"
          appHref="#contact"
          titleLine1="Reliable systems,"
          titleLine2="smarter software."
          subtitle={"IT infrastructure & operations specialist who builds ML\nand web apps with AI-assisted development."}
          primaryCta="View projects"
          primaryHref="#projects"
          secondaryCta="Download CV"
          secondaryHref={profile.cv}
          secondaryIcon={<Download size={9} strokeWidth={2.4} color="#fff" />}
          cardLeft={{ title: "200+ ATMs\nkept online.", text: "98% uptime across\nBCA's regional network." }}
          cardRight={{ title: "From ops\nto AI builds.", text: "Next.js, FastAPI,\nXGBoost & RAG." }}
          panelLabels={[
            ["Infra", "Networks & servers"],
            ["ML", "XGBoost pipelines"],
            ["Cloud", "AWS, GCP, Cloud Run"],
            ["ITIL", "Service mgmt."],
            ["Web", "Next.js apps"],
            ["AI", "RAG agents"],
          ]}
          badgeText="SMART WORKS • SMART STRATEGY —"
          trustedText={"Let's collaborate\non my projects."}
          calmText={"Based in\nSurabaya, ID."}
          showAvatars={false}
          // Your photo (background removed). Swap public/me.webp to change it.
          heroImage="/me.webp"
        />
      </div>
      <MobileHero />

      <About />
      <Skills />
      <Experience />
      <Projects />
      <Credentials />
      <Contact />
    </main>
  );
}
