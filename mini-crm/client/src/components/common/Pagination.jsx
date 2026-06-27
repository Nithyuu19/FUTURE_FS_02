import './Pagination.css';

const Pagination = ({ pagination, onPageChange }) => {
  const { page, totalPages, total, limit } = pagination;
  if (!totalPages || totalPages <= 1) return null;

  const start = (page - 1) * limit + 1;
  const end   = Math.min(page * limit, total);

  return (
    <div className="pagination">
      <span className="pagination-info">
        {start}–{end} of {total} leads
      </span>
      <div className="pagination-controls">
        <button className="btn btn-secondary btn-sm"
          onClick={() => onPageChange(page - 1)} disabled={page <= 1}>
          ‹ Prev
        </button>
        <span className="pagination-page">
          Page {page} of {totalPages}
        </span>
        <button className="btn btn-secondary btn-sm"
          onClick={() => onPageChange(page + 1)} disabled={page >= totalPages}>
          Next ›
        </button>
      </div>
    </div>
  );
};

export default Pagination;
