import React from 'react';
import { 
  CheckCircle, 
  Clock, 
  AlertTriangle, 
  XCircle, 
  TrendingUp, 
  Calendar,
  Users,
  Target
} from 'lucide-react';
import { useTask } from '../contexts/TaskContext';

const TaskStats: React.FC = () => {
  const { state } = useTask();

  const stats = React.useMemo(() => {
    const tasks = state.tasks;
    const total = tasks.length;
    const completed = tasks.filter(task => task.status === 'complete').length;
    const inProgress = tasks.filter(task => task.status === 'in_progress').length;
    const pending = tasks.filter(task => task.status === 'pending').length;
    const blocked = tasks.filter(task => task.status === 'blocked').length;
    
    const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;
    
    const overdue = tasks.filter(task => {
      const dueDate = new Date(task.dueDate);
      const now = new Date();
      return dueDate < now && task.status !== 'complete';
    }).length;

    const thisWeek = tasks.filter(task => {
      const dueDate = new Date(task.dueDate);
      const now = new Date();
      const weekEnd = new Date(now);
      weekEnd.setDate(weekEnd.getDate() + 7);
      return dueDate >= now && dueDate < weekEnd;
    }).length;

    const highPriority = tasks.filter(task => task.priority === 'high' && task.status !== 'complete').length;

    const uniqueAssignees = new Set(tasks.map(task => task.assignee.name)).size;
    const uniqueProjects = new Set(tasks.map(task => task.project)).size;

    const totalEstimatedHours = tasks.reduce((sum, task) => sum + (task.estimatedHours || 0), 0);
    const completedHours = tasks
      .filter(task => task.status === 'complete')
      .reduce((sum, task) => sum + (task.actualHours || task.estimatedHours || 0), 0);

    return {
      total,
      completed,
      inProgress,
      pending,
      blocked,
      completionRate,
      overdue,
      thisWeek,
      highPriority,
      uniqueAssignees,
      uniqueProjects,
      totalEstimatedHours,
      completedHours,
    };
  }, [state.tasks]);

  const StatCard: React.FC<{
    title: string;
    value: string | number;
    icon: React.ReactNode;
    color: string;
    subtitle?: string;
  }> = ({ title, value, icon, color, subtitle }) => (
    <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4 sm:p-6">
      <div className="flex items-center justify-between">
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium text-gray-600 dark:text-gray-400 truncate">{title}</p>
          <p className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mt-1">{value}</p>
          {subtitle && (
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{subtitle}</p>
          )}
        </div>
        <div className={`p-2 sm:p-3 rounded-full ${color} flex-shrink-0 ml-3`}>
          {icon}
        </div>
      </div>
    </div>
  );

  return (
    <div className="p-4 sm:p-6 space-y-4 sm:space-y-6">
      <div>
        <h2 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white mb-2">Resumen de Tareas</h2>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Vista general del progreso y estado de tus tareas
        </p>
      </div>

      {/* Main Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <StatCard
          title="Total de Tareas"
          value={stats.total}
          icon={<Target className="h-6 w-6 text-blue-600" />}
          color="bg-blue-100 dark:bg-blue-900/30"
        />
        
        <StatCard
          title="Completadas"
          value={stats.completed}
          icon={<CheckCircle className="h-6 w-6 text-green-600" />}
          color="bg-green-100 dark:bg-green-900/30"
          subtitle={`${stats.completionRate}% completado`}
        />
        
        <StatCard
          title="En Progreso"
          value={stats.inProgress}
          icon={<Clock className="h-6 w-6 text-purple-600" />}
          color="bg-purple-100 dark:bg-purple-900/30"
        />
        
        <StatCard
          title="Pendientes"
          value={stats.pending}
          icon={<AlertTriangle className="h-6 w-6 text-yellow-600" />}
          color="bg-yellow-100 dark:bg-yellow-900/30"
        />
      </div>

      {/* Secondary Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        <StatCard
          title="Tareas Vencidas"
          value={stats.overdue}
          icon={<XCircle className="h-6 w-6 text-red-600" />}
          color="bg-red-100 dark:bg-red-900/30"
          subtitle="Requieren atención"
        />
        
        <StatCard
          title="Esta Semana"
          value={stats.thisWeek}
          icon={<Calendar className="h-6 w-6 text-indigo-600" />}
          color="bg-indigo-100 dark:bg-indigo-900/30"
          subtitle="Próximas a vencer"
        />
        
        <StatCard
          title="Alta Prioridad"
          value={stats.highPriority}
          icon={<TrendingUp className="h-6 w-6 text-orange-600" />}
          color="bg-orange-100 dark:bg-orange-900/30"
          subtitle="Pendientes"
        />
      </div>

      {/* Team & Project Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
        <StatCard
          title="Miembros del Equipo"
          value={stats.uniqueAssignees}
          icon={<Users className="h-6 w-6 text-cyan-600" />}
          color="bg-cyan-100 dark:bg-cyan-900/30"
          subtitle="Asignados a tareas"
        />
        
        <StatCard
          title="Proyectos Activos"
          value={stats.uniqueProjects}
          icon={<Target className="h-6 w-6 text-pink-600" />}
          color="bg-pink-100 dark:bg-pink-900/30"
          subtitle="Con tareas asignadas"
        />
      </div>

      {/* Progress Bar */}
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white">Progreso General</h3>
          <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
            {stats.completionRate}% completado
          </span>
        </div>
        
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
          <div 
            className="bg-gradient-to-r from-blue-500 to-green-500 h-3 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${stats.completionRate}%` }}
          />
        </div>
        
        <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-2">
          <span>{stats.completed} completadas</span>
          <span>{stats.total - stats.completed} restantes</span>
        </div>
      </div>

      {/* Status Distribution */}
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Distribución por Estado</h3>
        
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="text-sm text-gray-700 dark:text-gray-300">Completadas</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-sm font-medium text-gray-900 dark:text-white">{stats.completed}</span>
              <span className="text-xs text-gray-500 dark:text-gray-400">
                ({stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0}%)
              </span>
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
              <span className="text-sm text-gray-700 dark:text-gray-300">En Progreso</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-sm font-medium text-gray-900 dark:text-white">{stats.inProgress}</span>
              <span className="text-xs text-gray-500 dark:text-gray-400">
                ({stats.total > 0 ? Math.round((stats.inProgress / stats.total) * 100) : 0}%)
              </span>
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
              <span className="text-sm text-gray-700 dark:text-gray-300">Pendientes</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-sm font-medium text-gray-900 dark:text-white">{stats.pending}</span>
              <span className="text-xs text-gray-500 dark:text-gray-400">
                ({stats.total > 0 ? Math.round((stats.pending / stats.total) * 100) : 0}%)
              </span>
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <span className="text-sm text-gray-700 dark:text-gray-300">Bloqueadas</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-sm font-medium text-gray-900 dark:text-white">{stats.blocked}</span>
              <span className="text-xs text-gray-500 dark:text-gray-400">
                ({stats.total > 0 ? Math.round((stats.blocked / stats.total) * 100) : 0}%)
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskStats;
