
import Hero from "@/components/home/Hero";
import AreaOfInterest from "@/components/home/AreaOfInterest";
import PhilosophySection from "@/components/home/PhilosophySection";
import AtGlance from "@/components/home/AtGlance";
import Journey from "@/components/home/Journey";
import Leadership from "@/components/home/Leadership";
import PastProjects from "@/components/home/PastProjects";
import WhySaakaar from "@/components/home/WhySaakaar";
import Testimonials from "@/components/home/Testimonials";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#111110]">
      <Hero />
      <AtGlance />
      <AreaOfInterest />
      <PastProjects />
      <Journey />
      <Leadership />
      <PhilosophySection />
      <WhySaakaar />
      <Testimonials />
    </div>
  );
}
