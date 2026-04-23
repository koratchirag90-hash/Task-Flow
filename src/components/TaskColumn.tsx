import { Droppable } from '@hello-pangea/dnd';
import type { Task, TaskStatus } from '../types';
import TaskCard from './TaskCard.tsx';
import { PackageOpen } from 'lucide-react';

interface TaskColumnProps {
  id: TaskStatus;
  title: string;
  tasks: Task[];
  isDraggingSource?: boolean;
}

export default function TaskColumn({ id, title, tasks, isDraggingSource }: TaskColumnProps) {
  return (
    <div 
      className="column glass-panel" 
      style={{ 
        zIndex: isDraggingSource ? 9999 : 1, 
        position: 'relative' 
      }}
    >
      <div className="column-header">
        <span>{title}</span>
        <span className="badge">{tasks.length}</span>
      </div>
      
      <Droppable droppableId={id}>
        {(provided, snapshot) => (
          <div
            className="column-body"
            ref={provided.innerRef}
            {...provided.droppableProps}
            style={{
              background: snapshot.isDraggingOver ? 'rgba(255, 255, 255, 0.05)' : 'transparent',
              transition: 'background 0.2s ease',
              borderRadius: '0 0 1rem 1rem',
            }}
          >
            {tasks.map((task, index) => (
              <TaskCard key={task.id} task={task} index={index} />
            ))}
            {provided.placeholder}
            
            {tasks.length === 0 && (
              <div className="empty-state">
                <PackageOpen size={48} className="empty-state-icon" />
                <p>No tasks here</p>
              </div>
            )}
          </div>
        )}
      </Droppable>
    </div>
  );
}
