import { useState, memo } from 'react';
import { Draggable } from '@hello-pangea/dnd';
import { useDispatch } from 'react-redux';
import { format } from 'date-fns';
import { Edit2, Trash2, Clock, User, CalendarDays } from 'lucide-react';
import type { Task } from '../types';
import { deleteTask } from '../store/taskSlice';
import TaskModal from './TaskModal';
import ConfirmModal from './ConfirmModal';

interface TaskCardProps {
  task: Task;
  index: number;
}

const TaskCard = ({ task, index }: TaskCardProps) => {
  const dispatch = useDispatch();
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const handleDelete = () => {
    dispatch(deleteTask(task.id));
  };

  return (
    <>
      <Draggable draggableId={task.id} index={index}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.draggableProps}
            {...provided.dragHandleProps}
            className={`task-card ${snapshot.isDragging ? 'is-dragging' : ''}`}
            style={{
              ...provided.draggableProps.style,
            }}
            onDoubleClick={() => setIsEditModalOpen(true)}
          >
            <div className="task-actions">
              <button 
                className="action-btn" 
                onClick={(e) => { e.stopPropagation(); setIsEditModalOpen(true); }}
                title="Edit Task"
              >
                <Edit2 size={14} />
              </button>
              <button 
                className="action-btn delete" 
                onClick={(e) => { e.stopPropagation(); setIsDeleteModalOpen(true); }}
                title="Delete Task"
              >
                <Trash2 size={14} />
              </button>
            </div>

            <div className="task-title">{task.title}</div>
            
            {task.description && (
              <div className="task-desc">{task.description}</div>
            )}

            <div className="task-meta" style={{ marginBottom: '0.75rem' }}>
              <span className={`task-priority priority-${task.priority}`}>
                {task.priority}
              </span>
              
              <div className="task-assignee" title="Assignee">
                <User size={14} />
                <span>{task.assignee}</span>
              </div>
            </div>

            <div className="task-meta" style={{ color: 'var(--text-muted)' }}>
              <div className="task-assignee" title="Created At">
                <Clock size={14} />
                <span>{format(new Date(task.createdAt), 'MMM d, yyyy')}</span>
              </div>
              {task.dueDate && (
                <div className="task-assignee" title="Due Date" style={{ color: new Date(task.dueDate) < new Date() ? 'var(--danger-color)' : 'inherit' }}>
                  <CalendarDays size={14} />
                  <span>{format(new Date(task.dueDate), 'MMM d, yyyy')}</span>
                </div>
              )}
            </div>
          </div>
        )}
      </Draggable>

      {isEditModalOpen && (
        <TaskModal task={task} onClose={() => setIsEditModalOpen(false)} />
      )}

      {isDeleteModalOpen && (
        <ConfirmModal
          title="Delete Task"
          message={`Are you sure you want to delete "${task.title}"? This action cannot be undone.`}
          confirmLabel="Delete Task"
          onConfirm={handleDelete}
          onClose={() => setIsDeleteModalOpen(false)}
        />
      )}
    </>
  );
};

export default memo(TaskCard);
