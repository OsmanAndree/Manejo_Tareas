import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { Task, Project, FilterOptions, SortOptions } from '../types/task';
import { useNotificationHelpers } from '../components/NotificationSystem';

interface TaskState {
  tasks: Task[];
  projects: Project[];
  filters: FilterOptions;
  sort: SortOptions;
  selectedTasks: string[];
  isLoading: boolean;
}

type TaskAction =
  | { type: 'SET_TASKS'; payload: Task[] }
  | { type: 'ADD_TASK'; payload: Task }
  | { type: 'UPDATE_TASK'; payload: { id: string; updates: Partial<Task> } }
  | { type: 'DELETE_TASK'; payload: string }
  | { type: 'DELETE_TASKS'; payload: string[] }
  | { type: 'SET_PROJECTS'; payload: Project[] }
  | { type: 'ADD_PROJECT'; payload: Project }
  | { type: 'UPDATE_PROJECT'; payload: { id: string; updates: Partial<Project> } }
  | { type: 'DELETE_PROJECT'; payload: string }
  | { type: 'SET_FILTERS'; payload: FilterOptions }
  | { type: 'SET_SORT'; payload: SortOptions }
  | { type: 'TOGGLE_TASK_SELECTION'; payload: string }
  | { type: 'SELECT_ALL_TASKS' }
  | { type: 'CLEAR_SELECTION' }
  | { type: 'SET_LOADING'; payload: boolean };

const initialState: TaskState = {
  tasks: [],
  projects: [],
  filters: {},
  sort: { field: 'createdAt', direction: 'desc' },
  selectedTasks: [],
  isLoading: false,
};

const taskReducer = (state: TaskState, action: TaskAction): TaskState => {
  switch (action.type) {
    case 'SET_TASKS':
      return { ...state, tasks: action.payload };
    
    case 'ADD_TASK':
      return { ...state, tasks: [action.payload, ...state.tasks] };
    
    case 'UPDATE_TASK':
      return {
        ...state,
        tasks: state.tasks.map(task =>
          task.id === action.payload.id
            ? { ...task, ...action.payload.updates, updatedAt: new Date().toISOString() }
            : task
        ),
      };
    
    case 'DELETE_TASK':
      return {
        ...state,
        tasks: state.tasks.filter(task => task.id !== action.payload),
        selectedTasks: state.selectedTasks.filter(id => id !== action.payload),
      };
    
    case 'DELETE_TASKS':
      return {
        ...state,
        tasks: state.tasks.filter(task => !action.payload.includes(task.id)),
        selectedTasks: [],
      };
    
    case 'SET_PROJECTS':
      return { ...state, projects: action.payload };
    
    case 'ADD_PROJECT':
      return { ...state, projects: [...state.projects, action.payload] };
    
    case 'UPDATE_PROJECT':
      return {
        ...state,
        projects: state.projects.map(project =>
          project.id === action.payload.id
            ? { ...project, ...action.payload.updates }
            : project
        ),
      };
    
    case 'DELETE_PROJECT':
      return {
        ...state,
        projects: state.projects.filter(project => project.id !== action.payload),
      };
    
    case 'SET_FILTERS':
      return { ...state, filters: action.payload };
    
    case 'SET_SORT':
      return { ...state, sort: action.payload };
    
    case 'TOGGLE_TASK_SELECTION':
      return {
        ...state,
        selectedTasks: state.selectedTasks.includes(action.payload)
          ? state.selectedTasks.filter(id => id !== action.payload)
          : [...state.selectedTasks, action.payload],
      };
    
    case 'SELECT_ALL_TASKS':
      return {
        ...state,
        selectedTasks: state.tasks.map(task => task.id),
      };
    
    case 'CLEAR_SELECTION':
      return { ...state, selectedTasks: [] };
    
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    
    default:
      return state;
  }
};

interface TaskContextType {
  state: TaskState;
  dispatch: React.Dispatch<TaskAction>;
  addTask: (task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  deleteSelectedTasks: () => void;
  addProject: (project: Omit<Project, 'id' | 'createdAt'>) => void;
  updateProject: (id: string, updates: Partial<Project>) => void;
  deleteProject: (id: string) => void;
  setFilters: (filters: FilterOptions) => void;
  setSort: (sort: SortOptions) => void;
  toggleTaskSelection: (id: string) => void;
  selectAllTasks: () => void;
  clearSelection: () => void;
  getFilteredTasks: () => Task[];
}

const TaskContext = createContext<TaskContextType | undefined>(undefined);

export const useTask = () => {
  const context = useContext(TaskContext);
  if (context === undefined) {
    throw new Error('useTask must be used within a TaskProvider');
  }
  return context;
};

export const TaskProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(taskReducer, initialState);
  const { showSuccess, showError, showWarning } = useNotificationHelpers();

  // Load data from localStorage on mount
  useEffect(() => {
    const loadData = () => {
      try {
        const savedTasks = localStorage.getItem('tasks');
        const savedProjects = localStorage.getItem('projects');
        
        if (savedTasks) {
          const tasks = JSON.parse(savedTasks);
          dispatch({ type: 'SET_TASKS', payload: tasks });
        } else {
          // Load initial sample data
          const sampleTasks: Task[] = [
            {
              id: '1',
              name: 'Diseñar nueva sección hero de la página de inicio',
              description: 'Crear un diseño moderno y atractivo para la sección principal de la página',
              status: 'in_progress',
              priority: 'high',
              assignee: { name: 'Sarah Chen', initials: 'SC', email: 'sarah@example.com' },
              dueDate: '2024-12-15',
              project: 'Rediseño del Sitio Web',
              tags: ['diseño', 'ui/ux'],
              comments: 3,
              attachments: 2,
              createdAt: '2024-12-01T10:00:00Z',
              updatedAt: '2024-12-01T10:00:00Z',
              estimatedHours: 8,
              actualHours: 4,
            },
            {
              id: '2',
              name: 'Implementar flujo de autenticación de usuarios',
              description: 'Desarrollar sistema completo de login y registro',
              status: 'pending',
              priority: 'medium',
              assignee: { name: 'Mike Johnson', initials: 'MJ', email: 'mike@example.com' },
              dueDate: '2024-12-18',
              project: 'Sistema de Autenticación',
              tags: ['backend', 'seguridad'],
              comments: 1,
              attachments: 0,
              createdAt: '2024-12-02T14:30:00Z',
              updatedAt: '2024-12-02T14:30:00Z',
              estimatedHours: 16,
            },
            {
              id: '3',
              name: 'Escribir documentación de la API',
              description: 'Crear documentación completa y ejemplos de uso',
              status: 'complete',
              priority: 'low',
              assignee: { name: 'Alex Rodriguez', initials: 'AR', email: 'alex@example.com' },
              dueDate: '2024-12-12',
              project: 'Documentación',
              tags: ['documentación', 'api'],
              comments: 5,
              attachments: 1,
              createdAt: '2024-11-28T09:15:00Z',
              updatedAt: '2024-12-10T16:45:00Z',
              estimatedHours: 6,
              actualHours: 6,
            },
            {
              id: '4',
              name: 'Configurar pipeline de CI/CD',
              description: 'Implementar integración y despliegue continuo',
              status: 'blocked',
              priority: 'high',
              assignee: { name: 'Emily Davis', initials: 'ED', email: 'emily@example.com' },
              dueDate: '2024-12-20',
              project: 'DevOps',
              tags: ['devops', 'ci/cd'],
              comments: 2,
              attachments: 3,
              createdAt: '2024-12-03T11:20:00Z',
              updatedAt: '2024-12-05T13:10:00Z',
              estimatedHours: 12,
            },
            {
              id: '5',
              name: 'Realizar entrevistas de investigación de usuarios',
              description: 'Conducir sesiones de entrevistas para entender las necesidades del usuario',
              status: 'in_progress',
              priority: 'medium',
              assignee: { name: 'John Smith', initials: 'JS', email: 'john@example.com' },
              dueDate: '2024-12-16',
              project: 'Investigación de Usuarios',
              tags: ['investigación', 'ux'],
              comments: 0,
              attachments: 0,
              createdAt: '2024-12-04T08:45:00Z',
              updatedAt: '2024-12-06T15:30:00Z',
              estimatedHours: 10,
              actualHours: 6,
            },
            {
              id: '6',
              name: 'Optimizar consultas de base de datos',
              description: 'Mejorar el rendimiento de las consultas más lentas',
              status: 'pending',
              priority: 'high',
              assignee: { name: 'Lisa Wang', initials: 'LW', email: 'lisa@example.com' },
              dueDate: '2024-12-22',
              project: 'Rendimiento',
              tags: ['backend', 'optimización'],
              comments: 1,
              attachments: 0,
              createdAt: '2024-12-05T12:00:00Z',
              updatedAt: '2024-12-05T12:00:00Z',
              estimatedHours: 8,
            },
          ];
          dispatch({ type: 'SET_TASKS', payload: sampleTasks });
        }

        if (savedProjects) {
          const projects = JSON.parse(savedProjects);
          dispatch({ type: 'SET_PROJECTS', payload: projects });
        } else {
          // Load initial sample projects
          const sampleProjects: Project[] = [
            {
              id: '1',
              name: 'Mi Enfoque',
              description: 'Tareas personales y de alta prioridad',
              color: '#3B82F6',
              emoji: '🧠',
              taskCount: 12,
              createdAt: '2024-11-01T00:00:00Z',
            },
            {
              id: '2',
              name: 'Lanzamiento de Producto',
              description: 'Todo lo relacionado con el lanzamiento del nuevo producto',
              color: '#10B981',
              emoji: '🚀',
              taskCount: 24,
              createdAt: '2024-11-15T00:00:00Z',
            },
            {
              id: '3',
              name: 'Marketing',
              description: 'Campañas y estrategias de marketing',
              color: '#F59E0B',
              emoji: '📈',
              taskCount: 8,
              createdAt: '2024-12-01T00:00:00Z',
            },
            {
              id: '4',
              name: 'Ideas',
              description: 'Ideas y proyectos futuros',
              color: '#8B5CF6',
              emoji: '💡',
              taskCount: 15,
              createdAt: '2024-10-01T00:00:00Z',
            },
          ];
          dispatch({ type: 'SET_PROJECTS', payload: sampleProjects });
        }
      } catch (error) {
        console.error('Error loading data from localStorage:', error);
      }
    };

    loadData();
  }, []);

  // Save data to localStorage whenever tasks or projects change
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(state.tasks));
  }, [state.tasks]);

  useEffect(() => {
    localStorage.setItem('projects', JSON.stringify(state.projects));
  }, [state.projects]);

  const addTask = (taskData: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      const newTask: Task = {
        ...taskData,
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      dispatch({ type: 'ADD_TASK', payload: newTask });
      showSuccess('Tarea creada', `La tarea "${taskData.name}" ha sido creada exitosamente.`);
    } catch (error) {
      showError('Error al crear tarea', 'No se pudo crear la tarea. Inténtalo de nuevo.');
    }
  };

  const updateTask = (id: string, updates: Partial<Task>) => {
    try {
      dispatch({ type: 'UPDATE_TASK', payload: { id, updates } });
      const task = state.tasks.find(t => t.id === id);
      if (task) {
        showSuccess('Tarea actualizada', `La tarea "${task.name}" ha sido actualizada.`);
      }
    } catch (error) {
      showError('Error al actualizar tarea', 'No se pudo actualizar la tarea. Inténtalo de nuevo.');
    }
  };

  const deleteTask = (id: string) => {
    try {
      const task = state.tasks.find(t => t.id === id);
      dispatch({ type: 'DELETE_TASK', payload: id });
      if (task) {
        showSuccess('Tarea eliminada', `La tarea "${task.name}" ha sido eliminada.`);
      }
    } catch (error) {
      showError('Error al eliminar tarea', 'No se pudo eliminar la tarea. Inténtalo de nuevo.');
    }
  };

  const deleteSelectedTasks = () => {
    try {
      const count = state.selectedTasks.length;
      dispatch({ type: 'DELETE_TASKS', payload: state.selectedTasks });
      showSuccess('Tareas eliminadas', `${count} tarea${count > 1 ? 's' : ''} eliminada${count > 1 ? 's' : ''} exitosamente.`);
    } catch (error) {
      showError('Error al eliminar tareas', 'No se pudieron eliminar las tareas. Inténtalo de nuevo.');
    }
  };

  const addProject = (projectData: Omit<Project, 'id' | 'createdAt'>) => {
    const newProject: Project = {
      ...projectData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    dispatch({ type: 'ADD_PROJECT', payload: newProject });
  };

  const updateProject = (id: string, updates: Partial<Project>) => {
    dispatch({ type: 'UPDATE_PROJECT', payload: { id, updates } });
  };

  const deleteProject = (id: string) => {
    dispatch({ type: 'DELETE_PROJECT', payload: id });
  };

  const setFilters = (filters: FilterOptions) => {
    dispatch({ type: 'SET_FILTERS', payload: filters });
  };

  const setSort = (sort: SortOptions) => {
    dispatch({ type: 'SET_SORT', payload: sort });
  };

  const toggleTaskSelection = (id: string) => {
    dispatch({ type: 'TOGGLE_TASK_SELECTION', payload: id });
  };

  const selectAllTasks = () => {
    dispatch({ type: 'SELECT_ALL_TASKS' });
  };

  const clearSelection = () => {
    dispatch({ type: 'CLEAR_SELECTION' });
  };

  const getFilteredTasks = (): Task[] => {
    let filtered = [...state.tasks];

    // Apply filters
    if (state.filters.status && state.filters.status.length > 0) {
      filtered = filtered.filter(task => state.filters.status!.includes(task.status));
    }

    if (state.filters.priority && state.filters.priority.length > 0) {
      filtered = filtered.filter(task => state.filters.priority!.includes(task.priority));
    }

    if (state.filters.assignee && state.filters.assignee.length > 0) {
      filtered = filtered.filter(task => state.filters.assignee!.includes(task.assignee.name));
    }

    if (state.filters.project && state.filters.project.length > 0) {
      filtered = filtered.filter(task => state.filters.project!.includes(task.project));
    }

    if (state.filters.dueDate) {
      const now = new Date();
      const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      
      filtered = filtered.filter(task => {
        const dueDate = new Date(task.dueDate);
        
        switch (state.filters.dueDate) {
          case 'today':
            return dueDate.toDateString() === today.toDateString();
          case 'this_week':
            const weekEnd = new Date(today);
            weekEnd.setDate(weekEnd.getDate() + 7);
            return dueDate >= today && dueDate < weekEnd;
          case 'this_month':
            return dueDate.getMonth() === today.getMonth() && dueDate.getFullYear() === today.getFullYear();
          case 'overdue':
            return dueDate < today;
          default:
            return true;
        }
      });
    }

    if (state.filters.search) {
      const searchTerm = state.filters.search.toLowerCase();
      filtered = filtered.filter(task =>
        task.name.toLowerCase().includes(searchTerm) ||
        task.description?.toLowerCase().includes(searchTerm) ||
        task.project.toLowerCase().includes(searchTerm) ||
        task.assignee.name.toLowerCase().includes(searchTerm) ||
        task.tags.some(tag => tag.toLowerCase().includes(searchTerm))
      );
    }

    // Apply sorting
    filtered.sort((a, b) => {
      let aValue: any = a[state.sort.field];
      let bValue: any = b[state.sort.field];

      if (state.sort.field === 'dueDate' || state.sort.field === 'createdAt') {
        aValue = new Date(aValue);
        bValue = new Date(bValue);
      }

      if (state.sort.field === 'assignee') {
        aValue = a.assignee.name;
        bValue = b.assignee.name;
      }

      if (aValue < bValue) return state.sort.direction === 'asc' ? -1 : 1;
      if (aValue > bValue) return state.sort.direction === 'asc' ? 1 : -1;
      return 0;
    });

    return filtered;
  };

  const contextValue: TaskContextType = {
    state,
    dispatch,
    addTask,
    updateTask,
    deleteTask,
    deleteSelectedTasks,
    addProject,
    updateProject,
    deleteProject,
    setFilters,
    setSort,
    toggleTaskSelection,
    selectAllTasks,
    clearSelection,
    getFilteredTasks,
  };

  return (
    <TaskContext.Provider value={contextValue}>
      {children}
    </TaskContext.Provider>
  );
};
