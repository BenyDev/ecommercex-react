import React, { useMemo } from "react";

const getVisiblePages = (page, totalPages, maxButtonRange = 5) => {
  if (!totalPages || totalPages <= 0) return [];

  let start = Math.max(0, page - Math.floor(maxButtonRange / 2));
  let end = start + maxButtonRange;

  if (end > totalPages) {
    end = totalPages;
    start = Math.max(0, end - maxButtonRange);
  }

  return Array.from({ length: end - start }, (_, i) => start + i);
};

const Pagination = ({
  page,
  totalPages,
  onPageChange,
  maxButtonRange = 5,
  className = "",
}) => {
  const canClickPrev = page > 0;
  const canClickNext = totalPages > 0 && page < totalPages - 1;

  const visiblePages = useMemo(
    () => getVisiblePages(page, totalPages, maxButtonRange),
    [page, totalPages, maxButtonRange],
  );

  const clickPrev = () => canClickPrev && onPageChange(page - 1);
  const clickNext = () => canClickNext && onPageChange(page + 1);

  return (
    <nav aria-label="Page navigation" className={className}>
      <ul className="pagination mb-0">
        <li className={`page-item ${!canClickPrev ? "disabled" : ""}`}>
          <button className="page-link" type="button" onClick={clickPrev}>
            Previous
          </button>
        </li>

        {visiblePages.map((p) => (
          <li key={p} className={`page-item ${p === page ? "active" : ""}`}>
            <button
              className="page-link"
              type="button"
              onClick={() => onPageChange(p)}
            >
              {p + 1}
            </button>
          </li>
        ))}

        <li className={`page-item ${!canClickNext ? "disabled" : ""}`}>
          <button className="page-link" type="button" onClick={clickNext}>
            Next
          </button>
        </li>
      </ul>
    </nav>
  );
};

export default Pagination;
