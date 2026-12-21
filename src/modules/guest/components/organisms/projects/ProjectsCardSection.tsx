import { ProjectCardProps } from "@/modules/guest/types/projects/types"
import ProjectCard from "../../molecules/projects/ProjectCard"
import { projectCard } from "@/assets/images/images"

export default function ProjectsCardSection() {
    // Test Data
    const initData: ProjectCardProps[] = [
        {
            id: "2",
            primaryImage: projectCard.src,
            title: "فيلا مودرن في التجمع الخامس",
            location: "القاهرة، حي النرجس",
            price: 28450000,
            currency: "ج.م",
            bedroomsCount: 3,
            bathroomsCount: 2,
            areaSize: 150,
            status: "Available"
        },
        
        {
            id: "2",
            primaryImage: projectCard.src,
            title: "فيلا مودرن في التجمع الخامس",
            location: "القاهرة، حي النرجس",
            price: 28450000,
            currency: "ج.م",
            bedroomsCount: 3,
            bathroomsCount: 2,
            areaSize: 150,
            status: "Available"
        },
    ]
    return (
        <section className="mt-20 container flexSection space-y-5 ">
            <div className="flex justify-between items-center ">
                <h2 className="text-2xl font-black text-[#27282A]">
                    المشاريع المتاحة (1)
                </h2>
            </div>
            
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 ">
                {initData.map((project, index) => (
                    <ProjectCard key={index} project={project} />
                ))}
            </div>
        </section>
    )
}
