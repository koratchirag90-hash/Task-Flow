import { useMemo, useState } from 'react';
import { DragDropContext } from '@hello-pangea/dnd';
import type { DropResult, DragStart } from '@hello-pangea/dnd';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '../store';
import { moveTask } from '../store/taskSlice';
import type { TaskStatus } from '../types';
import TaskColumn from './TaskColumn.tsx';

const COLUMNS: { id: TaskStatus; title: string }[] = [
  { id: 'BACKLOG', title: 'Backlog' },
  { id: 'IN_PROGRESS', title: 'In Progress' },
  { id: 'IN_REVIEW', title: 'In Review' },
  { id: 'DONE', title: 'Done' },
];

export default function Board() {
  const dispatch = useDispatch();
  const { tasks, searchQuery, filterAssignee, filterPriority } = useSelector((state: RootState) => state.board);

  const filteredTasks = useMemo(() => {
    const lowerQuery = searchQuery.toLowerCase();
    const lowerAssignee = filterAssignee ? filterAssignee.toLowerCase() : '';

    return tasks.filter(task => {
      const matchesSearch = lowerQuery ? task.title.toLowerCase().includes(lowerQuery) : true;
      const matchesAssignee = lowerAssignee ? task.assignee.toLowerCase().includes(lowerAssignee) : true;
      const matchesPriority = filterPriority === 'ALL' ? true : task.priority === filterPriority;
      
      return matchesSearch && matchesAssignee && matchesPriority;
    });
  }, [tasks, searchQuery, filterAssignee, filterPriority]);

  const [activeColumnId, setActiveColumnId] = useState<TaskStatus | null>(null);

  const handleDragStart = (start: DragStart) => {
    setActiveColumnId(start.source.droppableId as TaskStatus);
  };

  const handleDragEnd = (result: DropResult) => {
    setActiveColumnId(null);
    const { destination, source, draggableId } = result;

    if (!destination) return;

    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    ) {
      return;
    }

    const destTasks = filteredTasks.filter(task => task.status === destination.droppableId);
    const destTaskIds = destTasks.map(t => t.id);

    if (source.droppableId === destination.droppableId) {
      destTaskIds.splice(source.index, 1);
    }
    
    destTaskIds.splice(destination.index, 0, draggableId);
    const nextTaskId = destTaskIds[destination.index + 1] || null;

    dispatch(moveTask({
      id: draggableId,
      status: destination.droppableId as TaskStatus,
      nextTaskId
    }));
  };

  return (
    <DragDropContext onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
      <div className="board">
        {COLUMNS.map(col => {
          const columnTasks = filteredTasks
            .filter(task => task.status === col.id);

          return (
            <TaskColumn
              key={col.id}
              id={col.id}
              title={col.title}
              tasks={columnTasks}
              isDraggingSource={activeColumnId === col.id}
            />
          );
        })}
      </div>
    </DragDropContext>
  );
}
