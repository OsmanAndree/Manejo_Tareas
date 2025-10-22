import React, { useState } from 'react';
import { Filter, X, Search, Calendar, User, Tag, ChevronDown } from 'lucide-react';
import { useTask } from '../contexts/TaskContext';
import { FilterOptions } from '../types/task';

const TaskFilters: React.FC = () => {
  const { state, setFilters } = useTask();
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState(state.filters.search || '');

  const handleFilterChange = (newFilters: Partial<FilterOptions>) => {
    setFilters({ ...state.filters, ...newFilters });
  };

  const clearFilters = () => {
    setFilters({});
    setSearchTerm('');
  };

  const handleSearchChange = (value: string) => {
    setSearchTerm(value);
    handleFilterChange({ search: value });
  };

  const hasActiveFilters = Object.keys(state.filters).length > 0;

  return (
    <div className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 p-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        {/* Search Bar */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 dark:text-gray-500" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => handleSearchChange(e.target.value)}
            placeholder="Buscar tareas, proyectos o personas..."
            className="w-full pl-10 pr-4 py-2 text-sm bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
          />
        </div>

        {/* Filter Controls */}
        <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
          {/* Quick Filters */}
          <div className="flex items-center gap-1 sm:gap-2 flex-wrap">
            <button
              onClick={() => handleFilterChange({ status: ['pending'] })}
              className={`px-2 sm:px-3 py-1 text-xs font-medium rounded-full transition-colors ${
                state.filters.status?.includes('pending')
                  ? 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              Pendientes
            </button>
            <button
              onClick={() => handleFilterChange({ status: ['in_progress'] })}
              className={`px-2 sm:px-3 py-1 text-xs font-medium rounded-full transition-colors ${
                state.filters.status?.includes('in_progress')
                  ? 'bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-300'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              En Progreso
            </button>
            <button
              onClick={() => handleFilterChange({ dueDate: 'overdue' })}
              className={`px-2 sm:px-3 py-1 text-xs font-medium rounded-full transition-colors ${
                state.filters.dueDate === 'overdue'
                  ? 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              Vencidas
            </button>
          </div>

          {/* Advanced Filters Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
              hasActiveFilters
                ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600'
            }`}
          >
            <Filter className="h-4 w-4" />
            Filtros
            {hasActiveFilters && (
              <span className="bg-blue-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {Object.keys(state.filters).length}
              </span>
            )}
            <ChevronDown className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
          </button>

          {/* Clear Filters */}
          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="flex items-center gap-1 px-3 py-2 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 transition-colors"
            >
              <X className="h-4 w-4" />
              Limpiar
            </button>
          )}
        </div>
      </div>

      {/* Advanced Filters Panel */}
      {isOpen && (
        <div className="mt-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Status Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Estado
              </label>
              <div className="space-y-2">
                {[
                  { value: 'pending', label: 'Pendiente', color: 'yellow' },
                  { value: 'in_progress', label: 'En Progreso', color: 'purple' },
                  { value: 'complete', label: 'Completada', color: 'green' },
                  { value: 'blocked', label: 'Bloqueada', color: 'red' },
                ].map((status) => (
                  <label key={status.value} className="flex items-center">
                    <input
                      type="checkbox"
                      checked={state.filters.status?.includes(status.value as any) || false}
                      onChange={(e) => {
                        const currentStatus = state.filters.status || [];
                        if (e.target.checked) {
                          handleFilterChange({ status: [...currentStatus, status.value as any] });
                        } else {
                          handleFilterChange({ status: currentStatus.filter(s => s !== status.value) });
                        }
                      }}
                      className="rounded border-gray-300 dark:border-gray-600 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="ml-2 text-sm text-gray-700 dark:text-gray-300">
                      {status.label}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Priority Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Prioridad
              </label>
              <div className="space-y-2">
                {[
                  { value: 'low', label: 'Baja' },
                  { value: 'medium', label: 'Media' },
                  { value: 'high', label: 'Alta' },
                ].map((priority) => (
                  <label key={priority.value} className="flex items-center">
                    <input
                      type="checkbox"
                      checked={state.filters.priority?.includes(priority.value as any) || false}
                      onChange={(e) => {
                        const currentPriority = state.filters.priority || [];
                        if (e.target.checked) {
                          handleFilterChange({ priority: [...currentPriority, priority.value as any] });
                        } else {
                          handleFilterChange({ priority: currentPriority.filter(p => p !== priority.value) });
                        }
                      }}
                      className="rounded border-gray-300 dark:border-gray-600 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="ml-2 text-sm text-gray-700 dark:text-gray-300">
                      {priority.label}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Assignee Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Asignado a
              </label>
              <div className="space-y-2 max-h-32 overflow-y-auto">
                {Array.from(new Set(state.tasks.map(task => task.assignee.name))).map((assignee) => (
                  <label key={assignee} className="flex items-center">
                    <input
                      type="checkbox"
                      checked={state.filters.assignee?.includes(assignee) || false}
                      onChange={(e) => {
                        const currentAssignee = state.filters.assignee || [];
                        if (e.target.checked) {
                          handleFilterChange({ assignee: [...currentAssignee, assignee] });
                        } else {
                          handleFilterChange({ assignee: currentAssignee.filter(a => a !== assignee) });
                        }
                      }}
                      className="rounded border-gray-300 dark:border-gray-600 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="ml-2 text-sm text-gray-700 dark:text-gray-300">
                      {assignee}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Project Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Proyecto
              </label>
              <div className="space-y-2 max-h-32 overflow-y-auto">
                {state.projects.map((project) => (
                  <label key={project.id} className="flex items-center">
                    <input
                      type="checkbox"
                      checked={state.filters.project?.includes(project.name) || false}
                      onChange={(e) => {
                        const currentProject = state.filters.project || [];
                        if (e.target.checked) {
                          handleFilterChange({ project: [...currentProject, project.name] });
                        } else {
                          handleFilterChange({ project: currentProject.filter(p => p !== project.name) });
                        }
                      }}
                      className="rounded border-gray-300 dark:border-gray-600 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="ml-2 text-sm text-gray-700 dark:text-gray-300">
                      {project.emoji} {project.name}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Date Filters */}
          <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Fecha de Vencimiento
            </label>
            <div className="flex flex-wrap gap-2">
              {[
                { value: 'today', label: 'Hoy' },
                { value: 'this_week', label: 'Esta Semana' },
                { value: 'this_month', label: 'Este Mes' },
                { value: 'overdue', label: 'Vencidas' },
              ].map((dateFilter) => (
                <button
                  key={dateFilter.value}
                  onClick={() => {
                    if (state.filters.dueDate === dateFilter.value) {
                      handleFilterChange({ dueDate: undefined });
                    } else {
                      handleFilterChange({ dueDate: dateFilter.value as any });
                    }
                  }}
                  className={`px-3 py-1 text-xs font-medium rounded-full transition-colors ${
                    state.filters.dueDate === dateFilter.value
                      ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600'
                  }`}
                >
                  {dateFilter.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TaskFilters;
