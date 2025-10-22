import React, { useState } from 'react';
import { 
  MoreHorizontal, 
  Calendar, 
  MessageSquare, 
  Paperclip,
  Flag,
  Flame,
  Edit3,
  UserPlus,
  Trash2,
  Check,
  ChevronUp,
  ChevronDown,
  Clock
} from 'lucide-react';
import { useTask } from '../contexts/TaskContext';
import { Task } from '../types/task';
import TaskModal from './TaskModal';

const TaskTable = () => {
  const { state, getFilteredTasks, toggleTaskSelection, selectAllTasks, clearSelection, deleteTask, deleteSelectedTasks, updateTask } = useTask();
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [sortField, setSortField] = useState<keyof Task>('createdAt');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc');

  const filteredTasks = getFilteredTasks();
  const allSelected = state.selectedTasks.length === filteredTasks.length && filteredTasks.length > 0;
  const someSelected = state.selectedTasks.length > 0 && state.selectedTasks.length < filteredTasks.length;

  const handleSelectAll = () => {
    if (allSelected) {
      clearSelection();
    } else {
      selectAllTasks();
    }
  };

  const handleSort = (field: keyof Task) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  const handleDeleteTask = (taskId: string) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar esta tarea?')) {
      deleteTask(taskId);
    }
  };

  const handleBulkDelete = () => {
    if (window.confirm(`¿Estás seguro de que quieres eliminar ${state.selectedTasks.length} tareas?`)) {
      deleteSelectedTasks();
    }
  };

  const handleStatusChange = (taskId: string, newStatus: Task['status']) => {
    updateTask(taskId, { status: newStatus });
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = date.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return 'Hoy';
    if (diffDays === 1) return 'Mañana';
    if (diffDays === -1) return 'Ayer';
    if (diffDays < 0) return `Hace ${Math.abs(diffDays)} días`;
    if (diffDays <= 7) return `En ${diffDays} días`;
    
    return date.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' });
  };

  const isOverdue = (dateString: string) => {
    return new Date(dateString) < new Date();
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'in_progress':
        return 'bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-300';
      case 'complete':
        return 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300';
      case 'pending':
        return 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300';
      case 'blocked':
        return 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300';
      default:
        return 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-300';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'in_progress':
        return 'En Progreso';
      case 'complete':
        return 'Completada';
      case 'pending':
        return 'Pendiente';
      case 'blocked':
        return 'Bloqueada';
      default:
        return status;
    }
  };

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'high':
        return <Flag className="h-4 w-4 text-red-500" />;
      case 'medium':
        return <Flame className="h-4 w-4 text-orange-500" />;
      default:
        return null;
    }
  };

  const getPriorityLabel = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'Alta';
      case 'medium':
        return 'Media';
      case 'low':
        return 'Baja';
      default:
        return priority;
    }
  };

  return (
    <div className="flex-1 overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-semibold text-gray-900 dark:text-white">Tareas</h1>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              Gestiona el trabajo de tu equipo y rastrea el progreso
            </p>
          </div>
          {state.selectedTasks.length > 0 && (
            <div className="flex items-center gap-3">
              <span className="text-sm text-gray-600 dark:text-gray-400">
                {state.selectedTasks.length} seleccionada{state.selectedTasks.length > 1 ? 's' : ''}
              </span>
              <button
                onClick={handleBulkDelete}
                className="flex items-center gap-2 px-3 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
              >
                <Trash2 className="h-4 w-4" />
                Eliminar
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 sticky top-0">
            <tr>
              <th className="text-left py-3 px-3 sm:px-6 text-sm font-semibold text-gray-900 dark:text-white w-8">
                <input 
                  type="checkbox" 
                  checked={allSelected}
                  ref={(input) => {
                    if (input) input.indeterminate = someSelected;
                  }}
                  onChange={handleSelectAll}
                  className="rounded border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700" 
                />
              </th>
              <th 
                className="text-left py-3 px-3 sm:px-6 text-sm font-semibold text-gray-900 dark:text-white cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors min-w-[200px]"
                onClick={() => handleSort('name')}
              >
                <div className="flex items-center gap-1">
                  <span className="hidden sm:inline">Nombre de la Tarea</span>
                  <span className="sm:hidden">Tarea</span>
                  {sortField === 'name' && (
                    sortDirection === 'asc' ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />
                  )}
                </div>
              </th>
              <th 
                className="text-left py-3 px-3 sm:px-6 text-sm font-semibold text-gray-900 dark:text-white cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors hidden md:table-cell"
                onClick={() => handleSort('status')}
              >
                <div className="flex items-center gap-1">
                  Estado
                  {sortField === 'status' && (
                    sortDirection === 'asc' ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />
                  )}
                </div>
              </th>
              <th 
                className="text-left py-3 px-3 sm:px-6 text-sm font-semibold text-gray-900 dark:text-white cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors hidden lg:table-cell"
                onClick={() => handleSort('priority')}
              >
                <div className="flex items-center gap-1">
                  Prioridad
                  {sortField === 'priority' && (
                    sortDirection === 'asc' ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />
                  )}
                </div>
              </th>
              <th 
                className="text-left py-3 px-3 sm:px-6 text-sm font-semibold text-gray-900 dark:text-white cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors hidden lg:table-cell"
                onClick={() => handleSort('assignee')}
              >
                <div className="flex items-center gap-1">
                  Asignado a
                  {sortField === 'assignee' && (
                    sortDirection === 'asc' ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />
                  )}
                </div>
              </th>
              <th 
                className="text-left py-3 px-3 sm:px-6 text-sm font-semibold text-gray-900 dark:text-white cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors hidden sm:table-cell"
                onClick={() => handleSort('dueDate')}
              >
                <div className="flex items-center gap-1">
                  <span className="hidden md:inline">Fecha de Vencimiento</span>
                  <span className="md:hidden">Vence</span>
                  {sortField === 'dueDate' && (
                    sortDirection === 'asc' ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />
                  )}
                </div>
              </th>
              <th className="text-left py-3 px-3 sm:px-6 text-sm font-semibold text-gray-900 dark:text-white hidden xl:table-cell">
                Proyecto
              </th>
              <th className="text-left py-3 px-3 sm:px-6 text-sm font-semibold text-gray-900 dark:text-white w-8">
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredTasks.length === 0 ? (
              <tr>
                <td colSpan={8} className="py-12 text-center">
                  <div className="text-gray-500 dark:text-gray-400">
                    <p className="text-lg font-medium">No hay tareas que mostrar</p>
                    <p className="text-sm mt-1">Intenta ajustar tus filtros o crear una nueva tarea</p>
                  </div>
                </td>
              </tr>
            ) : (
              filteredTasks.map((task, index) => (
              <tr 
                key={task.id} 
                className={`group hover:bg-gray-50 dark:hover:bg-gray-800 border-b border-gray-100 dark:border-gray-700 transition-colors duration-150 ${
                    state.selectedTasks.includes(task.id) ? 'bg-blue-50 dark:bg-blue-900/20' : 
                  index % 2 === 0 ? 'bg-white dark:bg-gray-900' : 'bg-gray-50 dark:bg-gray-800'
                }`}
              >
                <td className="py-4 px-3 sm:px-6">
                  <input 
                    type="checkbox" 
                    checked={state.selectedTasks.includes(task.id)}
                    onChange={() => toggleTaskSelection(task.id)}
                    className="rounded border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700" 
                  />
                </td>
                <td className="py-4 px-3 sm:px-6">
                  <div className="flex items-center space-x-3">
                    <div className="flex-1 min-w-0">
                      <span className="text-sm font-medium text-gray-900 dark:text-white block truncate">{task.name}</span>
                      {task.description && (
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 line-clamp-1 hidden sm:block">
                          {task.description}
                        </p>
                      )}
                      {/* Mobile: Show status and priority inline */}
                      <div className="flex items-center gap-2 mt-2 sm:hidden">
                        <select
                          value={task.status}
                          onChange={(e) => handleStatusChange(task.id, e.target.value as Task['status'])}
                          className={`inline-flex px-2 py-1 text-xs font-medium rounded-full whitespace-nowrap border-0 focus:ring-2 focus:ring-blue-500 ${getStatusColor(task.status)}`}
                        >
                          <option value="pending">Pendiente</option>
                          <option value="in_progress">En Progreso</option>
                          <option value="complete">Completada</option>
                          <option value="blocked">Bloqueada</option>
                        </select>
                        {getPriorityIcon(task.priority)}
                      </div>
                      {task.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1 mt-2 hidden sm:flex">
                          {task.tags.slice(0, 3).map((tag, tagIndex) => (
                            <span
                              key={tagIndex}
                              className="inline-flex items-center px-1.5 py-0.5 rounded text-xs font-medium bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400"
                            >
                              {tag}
                            </span>
                          ))}
                          {task.tags.length > 3 && (
                            <span className="text-xs text-gray-500 dark:text-gray-400">
                              +{task.tags.length - 3} más
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                    <div className="flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button 
                        onClick={() => handleEditTask(task)}
                        className="p-1 text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300"
                      >
                        <Edit3 className="h-3 w-3" />
                      </button>
                      {task.comments > 0 && (
                        <div className="flex items-center space-x-1 text-gray-400 dark:text-gray-500 hidden sm:flex">
                          <MessageSquare className="h-3 w-3" />
                          <span className="text-xs">{task.comments}</span>
                        </div>
                      )}
                      {task.attachments > 0 && (
                        <div className="flex items-center space-x-1 text-gray-400 dark:text-gray-500 hidden sm:flex">
                          <Paperclip className="h-3 w-3" />
                          <span className="text-xs">{task.attachments}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </td>
                <td className="py-4 px-3 sm:px-6 hidden md:table-cell">
                  <select
                    value={task.status}
                    onChange={(e) => handleStatusChange(task.id, e.target.value as Task['status'])}
                    className={`inline-flex px-2 py-1 text-xs font-medium rounded-full whitespace-nowrap border-0 focus:ring-2 focus:ring-blue-500 ${getStatusColor(task.status)}`}
                  >
                    <option value="pending">Pendiente</option>
                    <option value="in_progress">En Progreso</option>
                    <option value="complete">Completada</option>
                    <option value="blocked">Bloqueada</option>
                  </select>
                </td>
                <td className="py-4 px-3 sm:px-6 hidden lg:table-cell">
                  <div className="flex items-center">
                    {getPriorityIcon(task.priority)}
                    <span className="ml-2 text-sm text-gray-600 dark:text-gray-400">
                      {getPriorityLabel(task.priority)}
                    </span>
                  </div>
                </td>
                <td className="py-4 px-3 sm:px-6 hidden lg:table-cell">
                  <div className="flex items-center space-x-2">
                    <div className="w-6 h-6 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-xs font-medium leading-none">{task.assignee.initials}</span>
                    </div>
                    <span className="text-sm text-gray-900 dark:text-white">{task.assignee.name}</span>
                    <button className="opacity-0 group-hover:opacity-100 transition-opacity text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300">
                      <UserPlus className="h-3 w-3" />
                    </button>
                  </div>
                </td>
                <td className="py-4 px-3 sm:px-6 hidden sm:table-cell">
                  <div className="flex items-center space-x-2">
                    <Calendar className={`h-4 w-4 ${isOverdue(task.dueDate) ? 'text-red-500' : 'text-gray-400 dark:text-gray-500'}`} />
                    <span className={`text-sm ${isOverdue(task.dueDate) ? 'text-red-600 dark:text-red-400 font-medium' : 'text-gray-900 dark:text-white'}`}>
                      {formatDate(task.dueDate)}
                    </span>
                  </div>
                </td>
                <td className="py-4 px-3 sm:px-6 hidden xl:table-cell">
                  <span className="text-sm text-gray-600 dark:text-gray-400">{task.project}</span>
                </td>
                <td className="py-4 px-3 sm:px-6">
                  <div className="flex items-center space-x-1">
                    {task.estimatedHours && (
                      <div className="flex items-center space-x-1 text-gray-400 dark:text-gray-500 opacity-0 group-hover:opacity-100 transition-opacity hidden sm:flex">
                        <Clock className="h-3 w-3" />
                        <span className="text-xs">{task.estimatedHours}h</span>
                      </div>
                    )}
                    <button 
                      onClick={() => handleDeleteTask(task.id)}
                      className="opacity-0 group-hover:opacity-100 transition-opacity text-gray-400 dark:text-gray-500 hover:text-red-600 dark:hover:text-red-400"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <TaskModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingTask(null);
        }}
        task={editingTask}
        mode={editingTask ? 'edit' : 'create'}
      />
    </div>
  );
};

export default TaskTable;