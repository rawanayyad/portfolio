import Contact from "@/components/Contact";
import Hero from "@/components/Hero";
import Journey from "@/components/Journey";
import Navbar from "@/components/Navbar";
import Skills from "@/components/Skills";
import SocialLinks from "@/components/SocialLinks";
import Work from "@/components/Work";
import { me } from "@/lib/data";

export default function Home() {
  return (
    <div className="container">
      <Navbar />
      <main>
        <Hero />
        <Work />
        <Journey />
        <Skills />
        <Contact />
      </main>
      <footer>
        <SocialLinks />
        <p>Made by {me.name} in Gaza</p>
      </footer>
    </div>
  );
}
