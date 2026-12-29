"use client";

import { useEffect, useState } from "react";
import { AnalysisBand } from "@/app/components/AnalysisBand";
import { formatPostMonth, type BlogPostPreview } from "@/app/lib/blog-shared";

const MOBILE_BREAKPOINT = 820;

function groupByMonth(analyses: BlogPostPreview[]) {
  const months: Array<{ analyses: BlogPostPreview[]; label: string }> = [];

  for (const analysis of analyses) {
    const label = formatPostMonth(analysis.created_at);
    const currentMonth = months.at(-1);

    if (currentMonth?.label === label) {
      currentMonth.analyses.push(analysis);
    } else {
      months.push({ analyses: [analysis], label });
    }
  }

  return months;
}

type AnalysisArchiveProps = {
  analyses: BlogPostPreview[];
};

export function AnalysisArchive({ analyses }: AnalysisArchiveProps) {
  const [isMobile, setIsMobile] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = isMobile ? 6 : 9;
  const totalPages = Math.ceil(analyses.length / itemsPerPage);
  const activePage = Math.min(currentPage, totalPages);
  const firstItemIndex = (activePage - 1) * itemsPerPage;
  const visibleAnalyses = analyses.slice(firstItemIndex, firstItemIndex + itemsPerPage);

  useEffect(() => {
    const mediaQuery = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT}px)`);
    const updateViewport = () => setIsMobile(mediaQuery.matches);

    updateViewport();
    mediaQuery.addEventListener("change", updateViewport);

    return () => mediaQuery.removeEventListener("change", updateViewport);
  }, []);

  return (
    <>
      {visibleAnalyses.length > 0 ? (
        groupByMonth(visibleAnalyses).map((month) => (
          <section key={month.label}>
            <h2 className="month-heading">{month.label}</h2>
            <ol className="bands">
              {month.analyses.map((analysis) => (
                <AnalysisBand analysis={analysis} heading="h3" key={analysis.id} showYear={false} />
              ))}
            </ol>
          </section>
        ))
      ) : (
        <p className="status-line">Ebben a témában még nincs elemzés.</p>
      )}

      {totalPages > 1 && (
        <nav className="pagination" aria-label="Elemzések lapozása">
          <p>
            {activePage}. oldal a {totalPages}-ből
          </p>
          <div>
            <button
              type="button"
              onClick={() => setCurrentPage((page) => page - 1)}
              disabled={activePage === 1}
            >
              Előző
            </button>
            {Array.from({ length: totalPages }, (_, index) => {
              const page = index + 1;

              return (
                <button
                  type="button"
                  aria-current={page === activePage ? "page" : undefined}
                  className={page === activePage ? "active" : undefined}
                  key={page}
                  onClick={() => setCurrentPage(page)}
                >
                  {page}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => setCurrentPage((page) => page + 1)}
              disabled={activePage === totalPages}
            >
              Következő
            </button>
          </div>
        </nav>
      )}
    </>
  );
}
