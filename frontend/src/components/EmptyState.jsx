import { ClipboardList } from 'lucide-react';

const EmptyState = ({ hasFilters }) => {
  return (
    <div className="empty-state">
      <ClipboardList size={42} />
      <h3>{hasFilters ? 'No matching tasks' : 'No tasks yet'}</h3>
      <p>
        {hasFilters
          ? 'Try changing the search text, status, or priority filter.'
          : 'Create your first task to start organizing your work.'}
      </p>
    </div>
  );
};

export default EmptyState;
