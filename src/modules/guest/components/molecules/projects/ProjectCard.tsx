"use client";

import type { ProjectCardProps } from "@/modules/guest/types/projects/types";
import { Card, CardContent } from "@/shared/components/ui/card";
import { MapPin } from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import Link from "next/link";

export default function ProjectCard({
    project,
}: {
    project: ProjectCardProps;
}) {
    const t = useTranslations("guest.projects.projectCard");

    return (
        <Card className="group h-full gap-0 overflow-hidden rounded-2xl border border-gold bg-card py-0 shadow-none ring-0 transition-shadow duration-300 hover:shadow-lg">
            <div className="relative aspect-4/3 w-full shrink-0 overflow-hidden bg-muted">
                {project.primaryImage ? (
                    <Image
                        src={project.primaryImage}
                        alt={project.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                ) : (
                    <div
                        className="h-full w-full bg-muted"
                        aria-hidden="true"
                    />
                )}

                {project.status && (
                    <span className="absolute inset-s-4 top-4 rounded-full bg-blue px-3 py-1 text-sm font-extrabold text-gold shadow-sm">
                        {project.status}
                    </span>
                )}
            </div>

            <CardContent className="flex flex-1 flex-col gap-2 p-5">
                <div className="flex flex-1 flex-col gap-2 space-y-2 pb-3 font-bold">
                    <h3 className="text-2xl text-blue-dark">
                        {project.price} {project.currency}
                    </h3>

                    <p className="text-[18px] text-field-text">
                        {project.title}
                    </p>

                    <div className="flex items-center gap-2">
                        <MapPin className="size-4" />
                        <span className="text-[14px] font-semibold text-field-text">
                            {project.location}
                        </span>
                    </div>

                    <div className="grid grid-cols-3 items-center gap-2 border-t border-[#E0E2E7] pt-3 text-center text-sm font-medium text-field-text">
                        <span>
                            {project.bedroomsCount} {t("rooms")}
                        </span>

                        <span className="border-x border-[#E0E2E7]">
                            {project.bathroomsCount} {t("bathrooms")}
                        </span>

                        <span>
                            {project.areaSize} {t("m2")}
                        </span>
                    </div>
                </div>

                <Link
                    href={`/projects/${project.id}`}
                    className="rounded-md bg-blue py-3 text-center text-[18px] font-bold text-blue-light outline outline-[#C4C6CF] duration-300 hover:bg-blue-dark-hover"
                >
                    {t("viewDetails")}
                </Link>
            </CardContent>
        </Card>
    );
}
