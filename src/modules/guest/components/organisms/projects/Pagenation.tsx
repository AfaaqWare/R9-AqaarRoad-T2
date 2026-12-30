"use client";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { usePathname, useSearchParams } from "next/navigation";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import type { ProjectPagination } from "@/modules/guest/types/projects/types";

const ELLIPSIS = "…";

function pageList(currentPage: number, totalPages: number): (number | typeof ELLIPSIS)[] {
    if (totalPages <= 5) return Array.from({ length: totalPages }, (_, index) => index + 1);
    if (currentPage <= 3) return [1, 2, 3, ELLIPSIS, totalPages];
    if (currentPage >= totalPages - 2) return [1, ELLIPSIS, totalPages - 2, totalPages - 1, totalPages];
    return [1, ELLIPSIS, currentPage - 1, currentPage, currentPage + 1, ELLIPSIS, totalPages];
}

export default function Pagenation({ pagination }: { pagination: ProjectPagination }) {
    const { page, totalPages } = pagination;
    const locale = useLocale();
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const t = useTranslations("guest.projects.pagination");

    if (totalPages <= 1) return null;

    const hrefForPage = (targetPage: number) => {
        if (targetPage < 1 || targetPage > totalPages) return undefined;
        const params = new URLSearchParams(searchParams.toString());
        params.set("page", String(targetPage));
        return `${pathname}?${params.toString()}`;
    };

    const isRtl = locale === "ar";
    const buttonClass = "grid size-10 shrink-0 place-items-center rounded-[4px] border border-gold text-[16px] leading-6 text-blue-dark-hover transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-dark-hover";

    return (
        <nav aria-label={t("pages")} className="flex flex-wrap items-center justify-center gap-4 pt-6">
            <PaginationButton href={hrefForPage(page - 1)} label={t("previous")} className={buttonClass}>
                {isRtl ? <ChevronRightIcon className="size-4" /> : <ChevronLeftIcon className="size-4" />}
            </PaginationButton>
            {pageList(page, totalPages).map((item, index) =>
                item === ELLIPSIS ? (
                    <span key={`ellipsis-${index}`} className="px-2 text-[16px] leading-6 text-blue-dark-hover">
                        {ELLIPSIS}
                    </span>
                ) : (
                    <PaginationButton
                        key={item}
                        href={hrefForPage(item)}
                        active={item === page}
                        className={buttonClass}
                    >
                        {item}
                    </PaginationButton>
                )
            )}
            <PaginationButton href={hrefForPage(page + 1)} label={t("next")} className={buttonClass}>
                {isRtl ? <ChevronLeftIcon className="size-4" /> : <ChevronRightIcon className="size-4" />}
            </PaginationButton>
        </nav>
    );
}

function PaginationButton({
    href,
    active = false,
    label,
    className,
    children,
}: {
    href?: string;
    active?: boolean;
    label?: string;
    className: string;
    children: React.ReactNode;
}) {
    const styles = active
        ? `${className} border-blue-dark-hover bg-blue-dark-hover font-bold text-field`
        : `${className} hover:bg-bg-gold`;

    if (!href) {
        return (
            <span aria-disabled="true" aria-label={label} className={`${styles} opacity-50`}>
                {children}
            </span>
        );
    }

    return (
        <Link href={href} aria-label={label} aria-current={active ? "page" : undefined} className={styles}>
            {children}
        </Link>
    );
}
