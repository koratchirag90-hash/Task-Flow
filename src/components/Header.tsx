import { useState } from 'react';
import { Plus, RotateCcw } from 'lucide-react';
import { useDispatch } from 'react-redux';
import FilterBar from './FilterBar';
import TaskModal from './TaskModal.tsx';
import { resetToMockData } from '../store/taskSlice';

export default function Header() {
  const dispatch = useDispatch();
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <header className="header">
      <div className="header-top">
        <h1 className="header-title">TaskFlow</h1>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button 
            className="btn-secondary" 
            onClick={() => dispatch(resetToMockData())}
            title="Reset to Mock Data"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem' }}
          >
            <RotateCcw size={18} />
            <span>Reset Mock Data</span>
          </button>
          <button className="btn-primary" onClick={() => setIsModalOpen(true)}>
            <Plus size={20} />
            <span>New Task</span>
          </button>
        </div>
      </div>
      <FilterBar />
      
      {isModalOpen && (
        <TaskModal onClose={() => setIsModalOpen(false)} />
      )}
    </header>
  );
}
