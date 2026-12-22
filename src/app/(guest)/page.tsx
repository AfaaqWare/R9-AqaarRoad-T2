import Hero from "@/modules/guest/components/organisms/home/Hero";
import SearchPanel from "@/modules/guest/components/organisms/home/SearchPanel";
import StatsSection from "@/modules/guest/components/organisms/home/StatsSection";
import MapSection from "@/modules/guest/components/organisms/home/MapSection";
import PartnersSection from "@/modules/guest/components/organisms/home/PartnersSection";
import TestimonialsSection from "@/modules/guest/components/organisms/home/TestimonialsSection";
import UserPath from "@/modules/guest/components/organisms/home/UserPath";
import SpecialProperties from "@/modules/guest/components/organisms/home/SpecialProperties";

export default function Home() {
  return (
    <div className="flex w-full flex-col bg-background overflow-x-hidden">
      <Hero />
      <div className="relative mx-auto -mt-16 w-[90%] max-w-[1240px] md:-mt-[8.6vw]">
        <SearchPanel />
        <StatsSection />
      </div>
      <UserPath />
      <MapSection />
      <PartnersSection />
      <TestimonialsSection />
      <SpecialProperties/>
    </div>
  );
}
