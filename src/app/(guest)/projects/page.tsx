import PartnersSection from "@/modules/guest/components/organisms/PartnersSection";
import Hero from "@/modules/guest/components/organisms/projects/Hero";
import ProjectsCardSection from "@/modules/guest/components/organisms/projects/ProjectsCardSection";

type ProjectsPageProps = {
    searchParams: Promise<{ city?: string | string[]; page?: string | string[] }>;
};

export default async function page({ searchParams }: ProjectsPageProps) {
    const params = await searchParams;
    const city = Array.isArray(params.city) ? params.city[0] : params.city;
    const rawPage = Array.isArray(params.page) ? params.page[0] : params.page;
    const requestedPage = Number(rawPage);
    const page = Number.isInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1;
    return (
        <div className="bg-white" >
            <Hero />
            <ProjectsCardSection city={city} page={page} pageSize={3} />
            <div className="bg-background border-t-2 border-gold">
            <PartnersSection />
            </div>
        </div>
    )
}
