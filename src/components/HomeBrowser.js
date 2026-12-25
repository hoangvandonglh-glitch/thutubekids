'use client';

import { Fragment, useMemo, useRef, useState } from 'react';
import AdBanner from '@/components/AdBanner';
import SiteHeader from '@/components/SiteHeader';
import VideoCard from '@/components/VideoCard';

// Search and pagination for the homepage. The first page of videos arrives in the
// HTML; the full list is fetched only once someone searches or turns the page.
export default function HomeBrowser({ firstPage, total, children }) {
  const pageSize = firstPage.length;
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const [allVideos, setAllVideos] = useState(null);
  const [failed, setFailed] = useState(false);
  const request = useRef(null);

  const loadAll = () => {
    if (allVideos || request.current) return;
    setFailed(false);
    request.current = fetch('/api/videos')
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then(setAllVideos)
      .catch(() => setFailed(true))
      .finally(() => {
        request.current = null;
      });
  };

  const search = query.trim().toLowerCase();
  const matches = useMemo(() => {
    if (!allVideos) return null;
    if (!search) return allVideos;
    return allVideos.filter(
      (v) => v.title.toLowerCase().includes(search) || v.channel.toLowerCase().includes(search)
    );
  }, [allVideos, search]);

  const showsFirstPage = !search && page === 1;
  const count = search ? matches?.length ?? null : total;
  const totalPages = Math.ceil((count ?? 0) / pageSize);
  const visible = showsFirstPage ? firstPage : matches?.slice((page - 1) * pageSize, page * pageSize);

  const goToPage = (next) => {
    loadAll();
    setPage(next);
    document.getElementById('all-videos-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <SiteHeader>
        <div className="header-search">
          <div className="search-input-wrap">
            <span className="search-icon">🔍</span>
            <input
              id="search-input"
              type="search"
              className="search-input"
              placeholder="Search songs, stories, channels..."
              value={query}
              onFocus={loadAll}
              onChange={(e) => {
                loadAll();
                setQuery(e.target.value);
                setPage(1);
              }}
              aria-label="Search videos"
            />
          </div>
        </div>
      </SiteHeader>

      {showsFirstPage && children}

      <AdBanner />

      <section className="videos-section" id="all-videos-section">
        <h2 className="section-title">
          {search ? `🔍 Results for "${query.trim()}"` : '🎬 All Videos'}
          {count !== null && (
            <span style={{ fontSize: '1rem', color: '#6B7280', fontWeight: 600 }}>&nbsp;({count})</span>
          )}
        </h2>

        {!visible ? (
          <div className="no-results" role="status">
            <span className="no-results-emoji">{failed ? '😕' : '⏳'}</span>
            <h3>{failed ? 'The video list did not load' : 'Loading videos…'}</h3>
            {failed && (
              <button type="button" className="pagination-btn" onClick={loadAll}>
                Try again
              </button>
            )}
          </div>
        ) : visible.length === 0 ? (
          <div className="no-results">
            <span className="no-results-emoji">🔍</span>
            <h3>No videos found!</h3>
            <p>Try a different search term or browse by category.</p>
          </div>
        ) : (
          <>
            <div className="videos-grid">
              {visible.map((video, index) => (
                <Fragment key={video.slug}>
                  {(index === 4 || index === 16) && <AdBanner format="in-feed" />}
                  <VideoCard video={video} index={index} />
                </Fragment>
              ))}
            </div>

            {totalPages > 1 && (
              <div className="pagination-wrap">
                <div className="pagination-nav">
                  <button
                    className="pagination-btn"
                    onClick={() => goToPage(page - 1)}
                    disabled={page === 1}
                    aria-label="Previous Page"
                  >
                    ◀ Prev
                  </button>
                  <div className="page-numbers-list">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                      <button
                        key={n}
                        onClick={() => goToPage(n)}
                        className={`page-number-btn${page === n ? ' page-number-active' : ''}`}
                        aria-label={`Page ${n}`}
                        aria-current={page === n ? 'page' : undefined}
                      >
                        {n}
                      </button>
                    ))}
                  </div>
                  <button
                    className="pagination-btn"
                    onClick={() => goToPage(page + 1)}
                    disabled={page === totalPages}
                    aria-label="Next Page"
                  >
                    Next ▶
                  </button>
                </div>
                <div className="pagination-info">
                  Showing {(page - 1) * pageSize + 1} – {Math.min(page * pageSize, count)} of {count} videos
                </div>
              </div>
            )}
          </>
        )}
      </section>
    </>
  );
}
