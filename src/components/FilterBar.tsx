import { useMemo, useState, useRef, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '../store';
import { setSearchQuery, setFilterAssignee, setFilterPriority } from '../store/taskSlice';
import { Search, ChevronDown } from 'lucide-react';
import type { TaskPriority } from '../types';

export default function FilterBar() {
  const dispatch = useDispatch();
  const { tasks, searchQuery, filterAssignee, filterPriority } = useSelector((state: RootState) => state.board);

  const [isAssigneeOpen, setIsAssigneeOpen] = useState(false);
  const assigneeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (assigneeRef.current && !assigneeRef.current.contains(event.target as Node)) {
        setIsAssigneeOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const uniqueAssignees = useMemo(() => {
    const assignees = new Set(tasks.map((t) => t.assignee).filter(Boolean));
    return Array.from(assignees).sort();
  }, [tasks]);

  const filteredAssignees = useMemo(() => {
    return uniqueAssignees.filter(a => a.toLowerCase().includes(filterAssignee.toLowerCase()));
  }, [uniqueAssignees, filterAssignee]);

  return (
    <div className="filters-bar glass-panel">
      <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
        <Search size={18} style={{ position: 'absolute', left: '0.75rem', color: 'var(--text-muted)' }} />
        <input
          type="text"
          placeholder="Search tasks..."
          className="filter-input"
          style={{ paddingLeft: '2.5rem' }}
          value={searchQuery}
          onChange={(e) => dispatch(setSearchQuery(e.target.value))}
        />
      </div>

      <div style={{ position: 'relative' }} ref={assigneeRef}>
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
          <input
            type="text"
            placeholder="Filter by Assignee..."
            className="filter-input"
            style={{ paddingRight: '2rem' }}
            value={filterAssignee}
            onChange={(e) => {
              dispatch(setFilterAssignee(e.target.value));
              setIsAssigneeOpen(true);
            }}
            onFocus={() => setIsAssigneeOpen(true)}
          />
          <ChevronDown
            size={18}
            style={{
              position: 'absolute',
              right: '0.75rem',
              color: 'var(--text-muted)',
              pointerEvents: 'none',
              transform: isAssigneeOpen ? 'rotate(180deg)' : 'none',
              transition: 'transform 0.2s',
            }}
          />
        </div>
        {isAssigneeOpen && (
          <div
            style={{
              position: 'absolute',
              top: '100%',
              left: 0,
              right: 0,
              marginTop: '0.5rem',
              background: '#1e293b',
              border: '1px solid var(--glass-border)',
              borderRadius: '0.5rem',
              boxShadow: 'var(--shadow-lg)',
              maxHeight: '200px',
              overflowY: 'auto',
              zIndex: 10,
            }}
          >
            {filteredAssignees.length > 0 ? (
              filteredAssignees.map((assignee) => (
                <div
                  key={assignee}
                  className="dropdown-item"
                  onClick={() => {
                    dispatch(setFilterAssignee(assignee));
                    setIsAssigneeOpen(false);
                  }}
                >
                  {assignee}
                </div>
              ))
            ) : (
              <div style={{ padding: '0.5rem 1rem', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                No assignees
              </div>
            )}
          </div>
        )}
      </div>

      <select
        className="filter-input"
        value={filterPriority}
        onChange={(e) => dispatch(setFilterPriority(e.target.value as TaskPriority | 'ALL'))}
      >
        <option value="ALL">All Priorities</option>
        <option value="LOW">Low Priority</option>
        <option value="MEDIUM">Medium Priority</option>
        <option value="HIGH">High Priority</option>
      </select>
    </div>
  );
}
