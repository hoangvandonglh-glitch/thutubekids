import Link from 'next/link';

// Server-rendered pagination made of real links, so crawlers can follow it.
export default function Pagination({ page, totalPages, hrefFor }) {
  if (totalPages <= 1) return null;

  return (
    <div className="pagination-wrap">
      <nav className="pagination-nav" aria-label="Pages">
        {page > 1 && (
          <Link className="pagination-btn" href={hrefFor(page - 1)}>◀ Prev</Link>
        )}
        <div className="page-numbers-list">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
            <Link
              key={n}
              href={hrefFor(n)}
              className={`page-number-btn${n === page ? ' page-number-active' : ''}`}
              aria-label={`Page ${n}`}
              aria-current={n === page ? 'page' : undefined}
            >
              {n}
            </Link>
          ))}
        </div>
        {page < totalPages && (
          <Link className="pagination-btn" href={hrefFor(page + 1)}>Next ▶</Link>
        )}
      </nav>
    </div>
  );
}
