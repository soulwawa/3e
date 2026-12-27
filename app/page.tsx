import Hero from "@/components/Hero";
import { ProfessionalProjects, PersonalProjects } from "@/components/Builds";
import Work from "@/components/Work";
import Contact from "@/components/Contact";

export default function Home() {
  // Links sent with applications use /#builds. Keep that fragment at the start of the page.
  return (
    <div id="builds" className="wrap">
      <Hero />
      <Work />
      <ProfessionalProjects />
      <PersonalProjects />
      <Contact />
    </div>
  );
}
