import { getLocale, getTranslations } from "next-intl/server";
import PageButton from "../atoms/PageButton";
import { type Filters, toHref } from "@/modules/properties/utils/filters";

const ELLIPSIS = "\u2026";

function pageList(current: number, total: number): (number | string)[] {
  const pages = [...new Set([1, current - 1, current, current + 1, total])]
    .filter(p => p >= 1 && p <= total)
    .sort((a, b) => a - b);
  return pages.flatMap((p, i) => {
    const gap = p - (pages[i - 1] ?? p - 1);
    if (gap === 2) return [p - 1, p];
    return gap > 2 ? [ELLIPSIS, p] : [p];
  });
}

export default async function Pagination({
  filters,
  page,
  totalPages,
}: {
  filters: Filters;
  page: number;
  totalPages: number;
}) {
  const locale = (await getLocale()) as "ar" | "en";
  const t = await getTranslations("propertiesPage");
  if (totalPages <= 1) return null;
  const href = (p: number) =>
    p >= 1 && p <= totalPages ? toHref({ ...filters, page: p }) : undefined;
  const previousGlyph = locale === "ar" ? "\u203a" : "\u2039";
  const nextGlyph = locale === "ar" ? "\u2039" : "\u203a";
  return (
    <nav aria-label={t("pages")} className="flex flex-wrap justify-center gap-3">
      <PageButton href={href(page - 1)} label={t("previous")}>
        {previousGlyph}
      </PageButton>
      {pageList(page, totalPages).map((p, i) =>
        p === ELLIPSIS ? (
          <span key={`gap-${i}`} className="text-muted-foreground self-end">
            {ELLIPSIS}
          </span>
        ) : (
          <PageButton key={p} href={href(p as number)} active={p === page}>
            {p}
          </PageButton>
        )
      )}
      <PageButton href={href(page + 1)} label={t("next")}>
        {nextGlyph}
      </PageButton>
    </nav>
  );
}
