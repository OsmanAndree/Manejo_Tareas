import React, { useState } from 'react';
import { 
  Target, 
  Plus, 
  Calendar, 
  TrendingUp, 
  CheckCircle, 
  Clock, 
  AlertTriangle,
  Edit3,
  Trash2,
  Filter,
  Search,
  ChevronDown,
  X,
  Flag,
  Flame,
  Star
} from 'lucide-react';
import { Goal, Milestone, GoalCategory } from '../types/goal';

const Goals: React.FC = () => {
  const [goals, setGoals] = useState<Goal[]>([
    {
      id: '1',
      title: 'Aprender React Avanzado',
      description: 'Dominar hooks avanzados, context API y patrones de diseño en React',
      category: 'learning',
      priority: 'high',
      status: 'in_progress',
      progress: 65,
      targetDate: '2024-12-31',
      createdAt: '2024-01-01T00:00:00Z',
      updatedAt: '2024-12-01T00:00:00Z',
      tasks: ['1', '2'],
      milestones: [
        {
          id: '1',
          title: 'Completar curso básico',
          description: 'Terminar el curso de React fundamentals',
          targetDate: '2024-02-15',
          completed: true,
          completedAt: '2024-02-10T00:00:00Z',
          progress: 100,
        },
        {
          id: '2',
          title: 'Proyecto personal',
          description: 'Crear una aplicación completa con React',
          targetDate: '2024-06-30',
          completed: true,
          completedAt: '2024-06-25T00:00:00Z',
          progress: 100,
        },
        {
          id: '3',
          title: 'Hooks avanzados',
          description: 'Dominar useReducer, useMemo, useCallback',
          targetDate: '2024-12-31',
          completed: false,
          progress: 30,
        },
      ],
      tags: ['react', 'javascript', 'frontend'],
    },
    {
      id: '2',
      title: 'Ejercicio Regular',
      description: 'Mantener una rutina de ejercicio de 4 veces por semana',
      category: 'health',
      priority: 'medium',
      status: 'in_progress',
      progress: 40,
      targetDate: '2024-12-31',
      createdAt: '2024-01-01T00:00:00Z',
      updatedAt: '2024-12-01T00:00:00Z',
      tasks: ['3'],
      milestones: [
        {
          id: '1',
          title: 'Rutina establecida',
          description: 'Mantener rutina por 1 mes consecutivo',
          targetDate: '2024-02-01',
          completed: true,
          completedAt: '2024-01-30T00:00:00Z',
          progress: 100,
        },
        {
          id: '2',
          title: 'Mejora física',
          description: 'Perder 5kg y mejorar resistencia',
          targetDate: '2024-06-30',
          completed: false,
          progress: 60,
        },
      ],
      tags: ['salud', 'fitness', 'disciplina'],
    },
    {
      id: '3',
      title: 'Ahorro para Vacaciones',
      description: 'Ahorrar $2000 para vacaciones en Europa',
      category: 'financial',
      priority: 'medium',
      status: 'in_progress',
      progress: 75,
      targetDate: '2024-08-31',
      createdAt: '2024-01-01T00:00:00Z',
      updatedAt: '2024-12-01T00:00:00Z',
      tasks: [],
      milestones: [
        {
          id: '1',
          title: 'Primer $500',
          description: 'Ahorrar los primeros $500',
          targetDate: '2024-03-31',
          completed: true,
          completedAt: '2024-03-25T00:00:00Z',
          progress: 100,
        },
        {
          id: '2',
          title: 'Mitad del objetivo',
          description: 'Ahorrar $1000',
          targetDate: '2024-06-30',
          completed: true,
          completedAt: '2024-06-20T00:00:00Z',
          progress: 100,
        },
        {
          id: '3',
          title: 'Objetivo completo',
          description: 'Ahorrar $2000',
          targetDate: '2024-08-31',
          completed: false,
          progress: 50,
        },
      ],
      tags: ['ahorro', 'vacaciones', 'europa'],
    },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingGoal, setEditingGoal] = useState<Goal | null>(null);
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const categories: GoalCategory[] = [
    { id: 'personal', name: 'Personal', color: '#3B82F6', emoji: '👤', description: 'Objetivos personales' },
    { id: 'work', name: 'Trabajo', color: '#10B981', emoji: '💼', description: 'Objetivos profesionales' },
    { id: 'health', name: 'Salud', color: '#F59E0B', emoji: '🏃', description: 'Salud y bienestar' },
    { id: 'learning', name: 'Aprendizaje', color: '#8B5CF6', emoji: '📚', description: 'Educación y desarrollo' },
    { id: 'financial', name: 'Financiero', color: '#EF4444', emoji: '💰', description: 'Objetivos económicos' },
    { id: 'other', name: 'Otros', color: '#6B7280', emoji: '🎯', description: 'Otros objetivos' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300';
      case 'in_progress':
        return 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300';
      case 'not_started':
        return 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-300';
      case 'paused':
        return 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300';
      case 'cancelled':
        return 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300';
      default:
        return 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-300';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'completed':
        return 'Completado';
      case 'in_progress':
        return 'En Progreso';
      case 'not_started':
        return 'No Iniciado';
      case 'paused':
        return 'Pausado';
      case 'cancelled':
        return 'Cancelado';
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
      case 'low':
        return <Star className="h-4 w-4 text-green-500" />;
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

  const getCategoryInfo = (categoryId: string) => {
    return categories.find(cat => cat.id === categoryId) || categories[5];
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('es-ES', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  const getDaysUntilTarget = (targetDate: string) => {
    const target = new Date(targetDate);
    const now = new Date();
    const diffTime = target.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const filteredGoals = goals.filter(goal => {
    const matchesStatus = filterStatus === 'all' || goal.status === filterStatus;
    const matchesCategory = filterCategory === 'all' || goal.category === filterCategory;
    const matchesSearch = goal.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         goal.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         goal.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    
    return matchesStatus && matchesCategory && matchesSearch;
  });

  const handleEditGoal = (goal: Goal) => {
    setEditingGoal(goal);
    setIsModalOpen(true);
  };

  const handleDeleteGoal = (goalId: string) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar este objetivo?')) {
      setGoals(prev => prev.filter(goal => goal.id !== goalId));
    }
  };

  const handleToggleMilestone = (goalId: string, milestoneId: string) => {
    setGoals(prev => prev.map(goal => {
      if (goal.id === goalId) {
        const updatedMilestones = goal.milestones.map(milestone => {
          if (milestone.id === milestoneId) {
            return {
              ...milestone,
              completed: !milestone.completed,
              completedAt: !milestone.completed ? new Date().toISOString() : undefined,
              progress: !milestone.completed ? 100 : 0,
            };
          }
          return milestone;
        });

        // Recalcular progreso del objetivo
        const completedMilestones = updatedMilestones.filter(m => m.completed).length;
        const totalMilestones = updatedMilestones.length;
        const newProgress = totalMilestones > 0 ? Math.round((completedMilestones / totalMilestones) * 100) : 0;

        return {
          ...goal,
          milestones: updatedMilestones,
          progress: newProgress,
          status: newProgress === 100 ? 'completed' : goal.status === 'completed' ? 'in_progress' : goal.status,
          updatedAt: new Date().toISOString(),
        };
      }
      return goal;
    }));
  };

  return (
    <div className="flex-1 overflow-hidden">
      {/* Header */}
      <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-semibold text-gray-900 dark:text-white">Objetivos</h1>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              Define y rastrea tus objetivos personales y profesionales
            </p>
          </div>
          
          <button
            onClick={() => {
              setEditingGoal(null);
              setIsModalOpen(true);
            }}
            className="flex items-center space-x-2 px-4 py-2 text-sm font-medium text-white bg-blue-600 dark:bg-blue-500 rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors"
          >
            <Plus className="h-4 w-4" />
            <span>Nuevo Objetivo</span>
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 dark:text-gray-500" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar objetivos..."
              className="w-full pl-10 pr-4 py-2 text-sm bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
            />
          </div>

          {/* Filters */}
          <div className="flex items-center gap-3">
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-3 py-2 text-sm bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 dark:text-white"
            >
              <option value="all">Todos los estados</option>
              <option value="not_started">No Iniciado</option>
              <option value="in_progress">En Progreso</option>
              <option value="completed">Completado</option>
              <option value="paused">Pausado</option>
              <option value="cancelled">Cancelado</option>
            </select>

            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="px-3 py-2 text-sm bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 dark:text-white"
            >
              <option value="all">Todas las categorías</option>
              {categories.map(category => (
                <option key={category.id} value={category.id}>
                  {category.emoji} {category.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Goals Grid */}
      <div className="flex-1 overflow-auto p-6">
        {filteredGoals.length === 0 ? (
          <div className="text-center py-12">
            <Target className="h-12 w-12 text-gray-400 dark:text-gray-500 mx-auto mb-4" />
            <p className="text-gray-500 dark:text-gray-400">No hay objetivos que mostrar</p>
            <button
              onClick={() => {
                setEditingGoal(null);
                setIsModalOpen(true);
              }}
              className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Crear tu primer objetivo
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredGoals.map(goal => {
              const categoryInfo = getCategoryInfo(goal.category);
              const daysUntilTarget = getDaysUntilTarget(goal.targetDate);
              const isOverdue = daysUntilTarget < 0 && goal.status !== 'completed';

              return (
                <div
                  key={goal.id}
                  className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6 hover:shadow-lg transition-shadow"
                >
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div 
                        className="w-10 h-10 rounded-full flex items-center justify-center text-white text-lg"
                        style={{ backgroundColor: categoryInfo.color }}
                      >
                        {categoryInfo.emoji}
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white">{goal.title}</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{categoryInfo.name}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleEditGoal(goal)}
                        className="p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                      >
                        <Edit3 className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteGoal(goal.id)}
                        className="p-1 text-gray-400 hover:text-red-600 dark:hover:text-red-400 transition-colors"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  {/* Description */}
                  {goal.description && (
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
                      {goal.description}
                    </p>
                  )}

                  {/* Progress */}
                  <div className="mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Progreso</span>
                      <span className="text-sm text-gray-600 dark:text-gray-400">{goal.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div
                        className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${goal.progress}%` }}
                      />
                    </div>
                  </div>

                  {/* Status and Priority */}
                  <div className="flex items-center justify-between mb-4">
                    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(goal.status)}`}>
                      {getStatusLabel(goal.status)}
                    </span>
                    <div className="flex items-center space-x-1">
                      {getPriorityIcon(goal.priority)}
                      <span className="text-xs text-gray-600 dark:text-gray-400">
                        {getPriorityLabel(goal.priority)}
                      </span>
                    </div>
                  </div>

                  {/* Target Date */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2">
                      <Calendar className={`h-4 w-4 ${isOverdue ? 'text-red-500' : 'text-gray-400 dark:text-gray-500'}`} />
                      <span className={`text-sm ${isOverdue ? 'text-red-600 dark:text-red-400 font-medium' : 'text-gray-600 dark:text-gray-400'}`}>
                        {formatDate(goal.targetDate)}
                      </span>
                    </div>
                    {isOverdue && (
                      <span className="text-xs text-red-600 dark:text-red-400 font-medium">
                        Vencido
                      </span>
                    )}
                  </div>

                  {/* Milestones */}
                  <div className="space-y-2">
                    <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300">Hitos</h4>
                    {goal.milestones.slice(0, 3).map(milestone => (
                      <div
                        key={milestone.id}
                        className="flex items-center space-x-2 p-2 bg-gray-50 dark:bg-gray-700 rounded-lg"
                      >
                        <button
                          onClick={() => handleToggleMilestone(goal.id, milestone.id)}
                          className={`w-4 h-4 rounded border-2 flex items-center justify-center transition-colors ${
                            milestone.completed
                              ? 'bg-green-500 border-green-500 text-white'
                              : 'border-gray-300 dark:border-gray-600 hover:border-green-500'
                          }`}
                        >
                          {milestone.completed && <CheckCircle className="h-3 w-3" />}
                        </button>
                        <div className="flex-1 min-w-0">
                          <p className={`text-sm truncate ${
                            milestone.completed
                              ? 'text-gray-500 dark:text-gray-400 line-through'
                              : 'text-gray-900 dark:text-white'
                          }`}>
                            {milestone.title}
                          </p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            {formatDate(milestone.targetDate)}
                          </p>
                        </div>
                      </div>
                    ))}
                    {goal.milestones.length > 3 && (
                      <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
                        +{goal.milestones.length - 3} hitos más
                      </p>
                    )}
                  </div>

                  {/* Tags */}
                  {goal.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-4">
                      {goal.tags.slice(0, 3).map((tag, index) => (
                        <span
                          key={index}
                          className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400"
                        >
                          {tag}
                        </span>
                      ))}
                      {goal.tags.length > 3 && (
                        <span className="text-xs text-gray-500 dark:text-gray-400">
                          +{goal.tags.length - 3}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Modal placeholder - you can implement this later */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                {editingGoal ? 'Editar Objetivo' : 'Nuevo Objetivo'}
              </h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            <div className="p-6">
              <p className="text-gray-600 dark:text-gray-400">
                Modal de objetivo en desarrollo. Aquí podrás crear y editar objetivos completos.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Goals;
