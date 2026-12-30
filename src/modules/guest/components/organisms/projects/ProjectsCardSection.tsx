import { getTranslations } from "next-intl/server"
import ProjectCard from "../../molecules/projects/ProjectCard"
import { GetPropertyDetails } from "@/modules/guest/api/get-properties-details"
import Pagenation from "./Pagenation"

export default async function ProjectsCardSection({ city, page, pageSize }: { city?: string; page: number, pageSize: number }) {
    const projectsResponse = await GetPropertyDetails(city, page, pageSize)
    const projects = projectsResponse.items
    const t = await getTranslations("guest.projects.length")
    return (
        <section className="mt-20 container flexSection space-y-5 ">
            <div className="flex justify-between items-center ">
                <h2 className="text-2xl font-black text-[#27282A]">
                    {t('title')} ({projectsResponse.totalCount})
                </h2>
            </div>

            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 ">
                {projects.map((project, index) => (
                    <ProjectCard key={index} project={project} />
                ))}
            </div>
            <Pagenation pagination={projectsResponse} />
        </section>
    )
}
