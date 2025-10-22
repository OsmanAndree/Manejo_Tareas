import React, { useState } from 'react';
import { ThemeProvider } from './contexts/ThemeContext';
import { TaskProvider } from './contexts/TaskContext';
import { NotificationProvider } from './components/NotificationSystem';
import Sidebar from './components/Sidebar';
import MobileNavigation from './components/MobileNavigation';
import TopNavigation from './components/TopNavigation';
import TaskFilters from './components/TaskFilters';
import TaskTable from './components/TaskTable';
import TaskStats from './components/TaskStats';
import Calendar from './components/Calendar';
import Goals from './components/Goals';
import Documents from './components/Documents';

function App() {
  const [activeView, setActiveView] = useState<'tasks' | 'dashboard' | 'calendar' | 'goals' | 'documents'>('tasks');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <ThemeProvider>
      <NotificationProvider>
        <TaskProvider>
          <div className="flex h-screen bg-white dark:bg-gray-900">
            {/* Desktop Sidebar */}
            <div className="hidden lg:block">
              <Sidebar activeView={activeView} setActiveView={setActiveView} />
            </div>
            
            {/* Mobile Navigation */}
            <MobileNavigation
              activeView={activeView}
              setActiveView={setActiveView}
              isOpen={isMobileMenuOpen}
              onToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            />
            
            <div className="flex-1 flex flex-col overflow-hidden">
              <TopNavigation />
              {activeView === 'tasks' ? (
                <>
                  <TaskFilters />
                  <TaskTable />
                </>
              ) : activeView === 'dashboard' ? (
                <TaskStats />
              ) : activeView === 'calendar' ? (
                <Calendar />
              ) : activeView === 'goals' ? (
                <Goals />
              ) : (
                <Documents />
              )}
            </div>
          </div>
        </TaskProvider>
      </NotificationProvider>
    </ThemeProvider>
  );
}

export default App;