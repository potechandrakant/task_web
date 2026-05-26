import { ChevronLeft, ChevronRight } from 'lucide-react';

const Pagination = ({ pagination, onPageChange }) => {
  if (!pagination || pagination.pages <= 1) return null;

  return (
    <nav className="pagination" aria-label="Task pagination">
      <button
        type="button"
        className="ghost-button"
        onClick={() => onPageChange(pagination.page - 1)}
        disabled={pagination.page === 1}
      >
        <ChevronLeft size={18} /> Prev
      </button>
      <span>
        Page {pagination.page} of {pagination.pages}
      </span>
      <button
        type="button"
        className="ghost-button"
        onClick={() => onPageChange(pagination.page + 1)}
        disabled={pagination.page === pagination.pages}
      >
        Next <ChevronRight size={18} />
      </button>
    </nav>
  );
};

export default Pagination;
