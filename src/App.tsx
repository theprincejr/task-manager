import { useState, useEffect } from 'react';
import { MainLayout } from './components/layout/MainLayout';
import { KanbanBoard } from './components/board/KanbanBoard';
import { TasksView } from './components/views/TasksView';
import { CalendarView, SettingsView } from './components/views/Placeholders';
import type { AppView } from './types/view';
import { useTaskStore } from './store/useTaskStore';
import { Modal } from './components/ui/Modal';
import { TaskForm } from './components/forms/TaskForm';
import type { Status, Task } from './types';

function App() {
  const [currentView, setCurrentView] = useState<AppView>('board');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeColumn, setActiveColumn] = useState<Status>('todo');
  const [editingTask, setEditingTask] = useState<Task | undefined>(undefined);
  const { fetchTasks } = useTaskStore();

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const openAddTask = (status: Status = 'todo') => {
    setEditingTask(undefined);
    setActiveColumn(status);
    setIsModalOpen(true);
  };

  const openEditTask = (task: Task) => {
    setEditingTask(task);
    setActiveColumn(task.status);
    setIsModalOpen(true);
  };

  const renderView = () => {
    switch (currentView) {
      case 'board':
        return <KanbanBoard onAddTask={openAddTask} onEditTask={openEditTask} />;
      case 'tasks':
        return <TasksView onEditTask={openEditTask} />;
      case 'calendar':
        return <CalendarView />;
      case 'settings':
        return <SettingsView />;
      default:
        return <KanbanBoard onAddTask={openAddTask} onEditTask={openEditTask} />;
    }
  };

  const getPageTitle = () => {
    switch (currentView) {
      case 'board': return { title: 'Project Board', subtitle: 'Manage your tasks and projects in one place.' };
      case 'tasks': return { title: 'My Tasks', subtitle: 'View all your tasks in a list.' };
      case 'calendar': return { title: 'Calendar', subtitle: 'Track your schedule.' };
      case 'settings': return { title: 'Settings', subtitle: 'Manage your preferences.' };
    }
  };

  const { title, subtitle } = getPageTitle();

  return (
    <>
      <MainLayout currentView={currentView} onNavigate={setCurrentView} onAddTask={() => openAddTask('todo')}>
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-white mb-1">{title}</h1>
          <p className="text-netflix-grey text-sm">{subtitle}</p>
        </div>
        {renderView()}
      </MainLayout>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingTask ? "Edit Task" : "Create New Task"}
      >
        <TaskForm
          initialStatus={activeColumn}
          initialTask={editingTask}
          onClose={() => setIsModalOpen(false)}
        />
      </Modal>
    </>
  )
}

export default App
