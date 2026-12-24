import PageButton from "../atoms/PageButton";
import { type Filters, toHref } from "../../../../lib/filters";

/** e.g. 1 … 4 5 6 … 10 */
function pageList(current: number, total: number): (number | "…")[] {
  const pages = [...new Set([1, current - 1, current, current + 1, total])]
    .filter((p) => p >= 1 && p <= total)
    .sort((a, b) => a - b);

  return pages.flatMap((p, i) => {
    const gap = p - (pages[i - 1] ?? p - 1);
    if (gap === 2) return [p - 1, p];
    return gap > 2 ? ["…" as const, p] : [p];
  });
}

export default function Pagination({ filters, page, totalPages, locale }: { filters: Filters; page: number; totalPages: number; locale: "ar" | "en" }) {
  if (totalPages <= 1) return null;
  const href = (p: number) => (p >= 1 && p <= totalPages ? toHref({ ...filters, page: p }) : undefined);

  return (
    <nav aria-label={locale === "en" ? "Pagination" : "الصفحات"} className="flex flex-wrap justify-center gap-3">
      {/* RTL: the first child sits on the right */}
      <PageButton href={href(page - 1)} label={locale === "en" ? "Previous page" : "الصفحة السابقة"}>›</PageButton>
      {pageList(page, totalPages).map((p, i) =>
        p === "…" ? (
          <span key={`gap-${i}`} className="self-end text-muted-foreground">…</span>
        ) : (
          <PageButton key={p} href={href(p)} active={p === page}>{p}</PageButton>
        )
      )}
      <PageButton href={href(page + 1)} label={locale === "en" ? "Next page" : "الصفحة التالية"}>‹</PageButton>
    </nav>
  );
}
