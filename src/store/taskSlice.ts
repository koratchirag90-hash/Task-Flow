import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { BoardState, Task, TaskStatus } from '../types';
import { v4 as uuidv4 } from 'uuid';

const MOCK_TASKS: Task[] = [
  {
    id: '1',
    title: 'Design System Update',
    description: 'Update the typography and color palette in the Figma design system to match the new brand guidelines.',
    assignee: 'Sarah Chen',
    priority: 'HIGH',
    status: 'IN_PROGRESS',
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    dueDate: new Date(Date.now() + 86400000 * 5).toISOString(),
  },
  {
    id: '2',
    title: 'Implement Auth Flow',
    description: 'Integrate Auth0 for user authentication and social login support.',
    assignee: 'Michael Ross',
    priority: 'HIGH',
    status: 'BACKLOG',
    createdAt: new Date(Date.now() - 86400000 * 5).toISOString(),
    dueDate: new Date(Date.now() + 86400000 * 10).toISOString(),
  },
  {
    id: '3',
    title: 'Mobile App Navigation',
    description: 'Refactor the bottom navigation bar to include the new "Insights" tab.',
    assignee: 'Sarah Chen',
    priority: 'MEDIUM',
    status: 'IN_REVIEW',
    createdAt: new Date(Date.now() - 86400000 * 3).toISOString(),
    dueDate: new Date(Date.now() + 86400000 * 2).toISOString(),
  },
  {
    id: '4',
    title: 'API Performance Tuning',
    description: 'Optimize the database queries for the dashboard analytics endpoint.',
    assignee: 'David Miller',
    priority: 'MEDIUM',
    status: 'IN_PROGRESS',
    createdAt: new Date(Date.now() - 86400000 * 1).toISOString(),
  },
  {
    id: '5',
    title: 'Bug: Card Hover Effect',
    description: 'The hover effect on task cards is flickering in Safari browsers.',
    assignee: 'Jessica Wu',
    priority: 'LOW',
    status: 'DONE',
    createdAt: new Date(Date.now() - 86400000 * 7).toISOString(),
    dueDate: new Date(Date.now() - 86400000 * 1).toISOString(),
  },
  {
    id: '6',
    title: 'Internal Tools Dashboard',
    description: 'Update the admin panel to support bulk task editing.',
    assignee: 'Jessica Wu',
    priority: 'LOW',
    status: 'BACKLOG',
    createdAt: new Date(Date.now() - 86400000 * 10).toISOString(),
  }
];

const loadState = (): Task[] => {
  try {
    const serializedState = localStorage.getItem('tasks');
    if (serializedState === null) {
      return [];
    }
    return JSON.parse(serializedState);
  } catch (err) {
    console.error('Could not load from localStorage', err);
    return [];
  }
};

const initialState: BoardState = {
  tasks: loadState(),
  searchQuery: '',
  filterAssignee: '',
  filterPriority: 'ALL',
};

const taskSlice = createSlice({
  name: 'board',
  initialState,
  reducers: {
    resetToMockData: (state) => {
      state.tasks = [...MOCK_TASKS];
      localStorage.setItem('tasks', JSON.stringify(state.tasks));
    },
    addTask: (state, action: PayloadAction<Omit<Task, 'id' | 'createdAt'>>) => {
      const newTask: Task = {
        ...action.payload,
        id: uuidv4(),
        createdAt: new Date().toISOString(),
      };
      state.tasks.unshift(newTask);
      localStorage.setItem('tasks', JSON.stringify(state.tasks));
    },
    updateTask: (state, action: PayloadAction<Task>) => {
      const index = state.tasks.findIndex(t => t.id === action.payload.id);
      if (index !== -1) {
        state.tasks[index] = action.payload;
        localStorage.setItem('tasks', JSON.stringify(state.tasks));
      }
    },
    deleteTask: (state, action: PayloadAction<string>) => {
      state.tasks = state.tasks.filter(t => t.id !== action.payload);
      localStorage.setItem('tasks', JSON.stringify(state.tasks));
    },
    moveTask: (state, action: PayloadAction<{ id: string; status: TaskStatus; nextTaskId: string | null }>) => {
      const { id, status, nextTaskId } = action.payload;
      const taskIndex = state.tasks.findIndex(t => t.id === id);
      if (taskIndex === -1) return;
      
      const [task] = state.tasks.splice(taskIndex, 1);
      task.status = status;
      
      if (!nextTaskId) {
        state.tasks.push(task);
      } else {
        const targetIndex = state.tasks.findIndex(t => t.id === nextTaskId);
        if (targetIndex !== -1) {
          state.tasks.splice(targetIndex, 0, task);
        } else {
          state.tasks.push(task);
        }
      }
      localStorage.setItem('tasks', JSON.stringify(state.tasks));
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },
    setFilterAssignee: (state, action: PayloadAction<string>) => {
      state.filterAssignee = action.payload;
    },
    setFilterPriority: (state, action: PayloadAction<BoardState['filterPriority']>) => {
      state.filterPriority = action.payload;
    },
  },
});

export const {
  resetToMockData,
  addTask,
  updateTask,
  deleteTask,
  moveTask,
  setSearchQuery,
  setFilterAssignee,
  setFilterPriority,
} = taskSlice.actions;

export default taskSlice.reducer;
