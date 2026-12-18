import PartnersSection from "@/modules/guest/components/organisms/PartnersSection";
import Hero from "@/modules/guest/components/organisms/projects/Hero";
import ProjectsCardSection from "@/modules/guest/components/organisms/projects/ProjectsCardSection";

export default function page() {
    return (
        <div className="bg-white" >
            <Hero />
            <ProjectsCardSection />
            <div className="bg-background border-t-2 border-gold">
            <PartnersSection />
            </div>
        </div>
    )
}
