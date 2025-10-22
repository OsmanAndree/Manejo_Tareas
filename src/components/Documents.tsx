import React, { useState } from 'react';
import { 
  FileText, 
  Folder, 
  Upload, 
  Search, 
  Filter, 
  Grid3X3, 
  List, 
  MoreHorizontal,
  Download,
  Share,
  Trash2,
  Edit3,
  Plus,
  FolderPlus,
  File,
  Image,
  FileVideo,
  Music,
  Archive,
  X,
  ChevronRight,
  ChevronDown,
  Calendar,
  User,
  Tag
} from 'lucide-react';
import { Document as DocumentType, DocumentFolder, ViewMode, SortBy, SortOrder } from '../types/document';

const Documents: React.FC = () => {
  const [documents, setDocuments] = useState<DocumentType[]>([
    {
      id: '1',
      name: 'Propuesta_Proyecto_2024.pdf',
      type: 'file',
      mimeType: 'application/pdf',
      size: 2048576, // 2MB
      url: '#',
      parentId: 'folder1',
      createdAt: '2024-11-15T10:30:00Z',
      updatedAt: '2024-11-20T14:45:00Z',
      createdBy: 'Juan Pérez',
      tags: ['proyecto', 'propuesta', '2024'],
      description: 'Propuesta completa para el proyecto de desarrollo web',
      isPublic: false,
      downloadCount: 12,
      lastAccessed: '2024-12-01T09:15:00Z',
    },
    {
      id: '2',
      name: 'Wireframes_UI_UX.sketch',
      type: 'file',
      mimeType: 'application/octet-stream',
      size: 5242880, // 5MB
      url: '#',
      parentId: 'folder2',
      createdAt: '2024-11-10T08:20:00Z',
      updatedAt: '2024-11-25T16:30:00Z',
      createdBy: 'María García',
      tags: ['diseño', 'ui', 'ux', 'wireframes'],
      description: 'Wireframes y mockups para la nueva interfaz',
      isPublic: true,
      downloadCount: 8,
      lastAccessed: '2024-11-28T11:20:00Z',
    },
    {
      id: '3',
      name: 'Logo_Empresa.png',
      type: 'file',
      mimeType: 'image/png',
      size: 102400, // 100KB
      url: '#',
      parentId: 'folder3',
      createdAt: '2024-10-05T12:00:00Z',
      updatedAt: '2024-10-05T12:00:00Z',
      createdBy: 'Carlos López',
      tags: ['logo', 'branding', 'imagen'],
      description: 'Logo oficial de la empresa en alta resolución',
      isPublic: true,
      downloadCount: 25,
      lastAccessed: '2024-11-30T15:45:00Z',
    },
    {
      id: '4',
      name: 'Presentación_Cliente.pptx',
      type: 'file',
      mimeType: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
      size: 15728640, // 15MB
      url: '#',
      parentId: 'folder1',
      createdAt: '2024-11-28T09:15:00Z',
      updatedAt: '2024-12-01T10:30:00Z',
      createdBy: 'Ana Rodríguez',
      tags: ['presentación', 'cliente', 'powerpoint'],
      description: 'Presentación para reunión con cliente importante',
      isPublic: false,
      downloadCount: 3,
      lastAccessed: '2024-12-01T10:30:00Z',
    },
    {
      id: '5',
      name: 'Manual_Usuario.docx',
      type: 'file',
      mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      size: 3145728, // 3MB
      url: '#',
      parentId: 'folder4',
      createdAt: '2024-11-20T14:20:00Z',
      updatedAt: '2024-11-25T11:45:00Z',
      createdBy: 'Luis Martínez',
      tags: ['manual', 'documentación', 'usuario'],
      description: 'Manual completo de usuario para la aplicación',
      isPublic: true,
      downloadCount: 18,
      lastAccessed: '2024-11-29T13:20:00Z',
    },
  ]);

  const [folders, setFolders] = useState<DocumentFolder[]>([
    {
      id: 'folder1',
      name: 'Proyectos',
      parentId: undefined,
      createdAt: '2024-01-01T00:00:00Z',
      updatedAt: '2024-12-01T10:30:00Z',
      createdBy: 'Sistema',
      description: 'Documentos relacionados con proyectos activos',
      color: '#3B82F6',
      icon: '📁',
      documentCount: 2,
    },
    {
      id: 'folder2',
      name: 'Diseño',
      parentId: undefined,
      createdAt: '2024-01-01T00:00:00Z',
      updatedAt: '2024-11-25T16:30:00Z',
      createdBy: 'Sistema',
      description: 'Recursos de diseño y creativos',
      color: '#10B981',
      icon: '🎨',
      documentCount: 1,
    },
    {
      id: 'folder3',
      name: 'Branding',
      parentId: 'folder2',
      createdAt: '2024-01-01T00:00:00Z',
      updatedAt: '2024-11-30T15:45:00Z',
      createdBy: 'Sistema',
      description: 'Elementos de marca y identidad visual',
      color: '#F59E0B',
      icon: '🏷️',
      documentCount: 1,
    },
    {
      id: 'folder4',
      name: 'Documentación',
      parentId: undefined,
      createdAt: '2024-01-01T00:00:00Z',
      updatedAt: '2024-11-29T13:20:00Z',
      createdBy: 'Sistema',
      description: 'Manuales y documentación técnica',
      color: '#8B5CF6',
      icon: '📚',
      documentCount: 1,
    },
  ]);

  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [sortBy, setSortBy] = useState<SortBy>('updatedAt');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState<'all' | 'files' | 'folders'>('all');
  const [currentFolder, setCurrentFolder] = useState<string | undefined>(undefined);
  const [expandedFolders, setExpandedFolders] = useState<Set<string>>(new Set());

  const getFileIcon = (mimeType?: string) => {
    if (!mimeType) return <File className="h-5 w-5" />;
    
    if (mimeType.startsWith('image/')) return <Image className="h-5 w-5 text-green-500" />;
    if (mimeType.startsWith('video/')) return <FileVideo className="h-5 w-5 text-purple-500" />;
    if (mimeType.startsWith('audio/')) return <Music className="h-5 w-5 text-pink-500" />;
    if (mimeType.includes('pdf')) return <FileText className="h-5 w-5 text-red-500" />;
    if (mimeType.includes('word')) return <FileText className="h-5 w-5 text-blue-500" />;
    if (mimeType.includes('excel')) return <FileText className="h-5 w-5 text-green-600" />;
    if (mimeType.includes('powerpoint')) return <FileText className="h-5 w-5 text-orange-500" />;
    if (mimeType.includes('zip') || mimeType.includes('rar')) return <Archive className="h-5 w-5 text-gray-500" />;
    
    return <File className="h-5 w-5 text-gray-500" />;
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('es-ES', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  const getCurrentItems = () => {
    const currentItems = [
      ...folders.filter(folder => folder.parentId === currentFolder),
      ...documents.filter(doc => doc.parentId === currentFolder)
    ];

    // Filter by type
    let filteredItems = currentItems;
    if (selectedType === 'files') {
      filteredItems = currentItems.filter(item => item.type === 'file');
    } else if (selectedType === 'folders') {
      filteredItems = currentItems.filter(item => item.type === 'folder');
    }

    // Filter by search term
    if (searchTerm) {
      filteredItems = filteredItems.filter(item =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (item.type === 'file' && (item as DocumentType).tags.some(tag => 
          tag.toLowerCase().includes(searchTerm.toLowerCase())
        ))
      );
    }

    // Sort items
    filteredItems.sort((a, b) => {
      let aValue: any, bValue: any;
      
      switch (sortBy) {
        case 'name':
          aValue = a.name.toLowerCase();
          bValue = b.name.toLowerCase();
          break;
        case 'createdAt':
          aValue = new Date(a.createdAt);
          bValue = new Date(b.createdAt);
          break;
        case 'updatedAt':
          aValue = new Date(a.updatedAt);
          bValue = new Date(b.updatedAt);
          break;
        case 'size':
          aValue = (a as DocumentType).size || 0;
          bValue = (b as DocumentType).size || 0;
          break;
        case 'type':
          aValue = a.type;
          bValue = b.type;
          break;
        default:
          aValue = a.name.toLowerCase();
          bValue = b.name.toLowerCase();
      }

      if (aValue < bValue) return sortOrder === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });

    return filteredItems;
  };

  const getBreadcrumb = () => {
    const breadcrumb = [];
    let current = currentFolder;
    
    while (current) {
      const folder = folders.find(f => f.id === current);
      if (folder) {
        breadcrumb.unshift(folder);
        current = folder.parentId;
      } else {
        break;
      }
    }
    
    return breadcrumb;
  };

  const toggleFolderExpansion = (folderId: string) => {
    setExpandedFolders(prev => {
      const newSet = new Set(prev);
      if (newSet.has(folderId)) {
        newSet.delete(folderId);
      } else {
        newSet.add(folderId);
      }
      return newSet;
    });
  };

  const handleFolderClick = (folderId: string) => {
    setCurrentFolder(folderId);
  };

  const handleBackClick = () => {
    const currentFolderObj = folders.find(f => f.id === currentFolder);
    setCurrentFolder(currentFolderObj?.parentId);
  };

  const currentItems = getCurrentItems();
  const breadcrumb = getBreadcrumb();

  return (
    <div className="flex-1 overflow-hidden">
      {/* Header */}
      <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-semibold text-gray-900 dark:text-white">Documentos</h1>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              Gestiona y organiza todos tus archivos y documentos
            </p>
          </div>
          
          <div className="flex items-center space-x-3">
            <button className="flex items-center space-x-2 px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
              <FolderPlus className="h-4 w-4" />
              <span>Nueva Carpeta</span>
            </button>
            <button className="flex items-center space-x-2 px-4 py-2 text-sm font-medium text-white bg-blue-600 dark:bg-blue-500 rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors">
              <Upload className="h-4 w-4" />
              <span>Subir Archivo</span>
            </button>
          </div>
        </div>
      </div>

      {/* Breadcrumb */}
      {breadcrumb.length > 0 && (
        <div className="px-6 py-3 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800">
          <div className="flex items-center space-x-2">
            <button
              onClick={handleBackClick}
              className="flex items-center space-x-1 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
            >
              <ChevronRight className="h-4 w-4 rotate-180" />
              <span>Atrás</span>
            </button>
            {breadcrumb.map((folder, index) => (
              <React.Fragment key={folder.id}>
                <ChevronRight className="h-4 w-4 text-gray-400" />
                <button
                  onClick={() => setCurrentFolder(folder.id)}
                  className="text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
                >
                  {folder.name}
                </button>
              </React.Fragment>
            ))}
          </div>
        </div>
      )}

      {/* Filters and Search */}
      <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 dark:text-gray-500" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar archivos y carpetas..."
              className="w-full pl-10 pr-4 py-2 text-sm bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
            />
          </div>

          {/* Controls */}
          <div className="flex items-center gap-3">
            {/* Type Filter */}
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value as 'all' | 'files' | 'folders')}
              className="px-3 py-2 text-sm bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 dark:text-white"
            >
              <option value="all">Todos</option>
              <option value="files">Solo archivos</option>
              <option value="folders">Solo carpetas</option>
            </select>

            {/* Sort */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortBy)}
              className="px-3 py-2 text-sm bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 dark:text-white"
            >
              <option value="name">Nombre</option>
              <option value="updatedAt">Modificado</option>
              <option value="createdAt">Creado</option>
              <option value="size">Tamaño</option>
              <option value="type">Tipo</option>
            </select>

            {/* View Mode */}
            <div className="flex items-center bg-white dark:bg-gray-700 rounded-lg p-1 border border-gray-200 dark:border-gray-600">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                <Grid3X3 className="h-4 w-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded transition-colors ${
                  viewMode === 'list'
                    ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                }`}
              >
                <List className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto p-6">
        {currentItems.length === 0 ? (
          <div className="text-center py-12">
            <Folder className="h-12 w-12 text-gray-400 dark:text-gray-500 mx-auto mb-4" />
            <p className="text-gray-500 dark:text-gray-400">
              {searchTerm ? 'No se encontraron archivos' : 'Esta carpeta está vacía'}
            </p>
            {!searchTerm && (
              <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                Subir tu primer archivo
              </button>
            )}
          </div>
        ) : viewMode === 'grid' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
            {currentItems.map(item => (
              <div
                key={item.id}
                className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4 hover:shadow-md transition-shadow cursor-pointer group"
                onClick={() => item.type === 'folder' && handleFolderClick(item.id)}
              >
                <div className="flex flex-col items-center text-center">
                  <div className="mb-3">
                    {item.type === 'folder' ? (
                      <div 
                        className="w-12 h-12 rounded-lg flex items-center justify-center text-2xl"
                        style={{ backgroundColor: (item as DocumentFolder).color + '20' }}
                      >
                        {(item as DocumentFolder).icon}
                      </div>
                    ) : (
                      <div className="w-12 h-12 bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center">
                        {getFileIcon((item as DocumentType).mimeType)}
                      </div>
                    )}
                  </div>
                  
                  <h3 className="text-sm font-medium text-gray-900 dark:text-white mb-1 line-clamp-2">
                    {item.name}
                  </h3>
                  
                  {item.type === 'file' && (
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
                      {formatFileSize((item as DocumentType).size || 0)}
                    </p>
                  )}
                  
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {formatDate(item.updatedAt)}
                  </p>
                </div>
                
                {/* Actions */}
                <div className="opacity-0 group-hover:opacity-100 transition-opacity absolute top-2 right-2">
                  <button className="p-1 bg-white dark:bg-gray-800 rounded shadow-sm text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
                    <MoreHorizontal className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
            <div className="divide-y divide-gray-200 dark:divide-gray-700">
              {currentItems.map(item => (
                <div
                  key={item.id}
                  className="flex items-center p-4 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors cursor-pointer group"
                  onClick={() => item.type === 'folder' && handleFolderClick(item.id)}
                >
                  <div className="flex items-center space-x-4 flex-1 min-w-0">
                    <div className="flex-shrink-0">
                      {item.type === 'folder' ? (
                        <div 
                          className="w-10 h-10 rounded-lg flex items-center justify-center text-lg"
                          style={{ backgroundColor: (item as DocumentFolder).color + '20' }}
                        >
                          {(item as DocumentFolder).icon}
                        </div>
                      ) : (
                        <div className="w-10 h-10 bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center">
                          {getFileIcon((item as DocumentType).mimeType)}
                        </div>
                      )}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-medium text-gray-900 dark:text-white truncate">
                        {item.name}
                      </h3>
                      <div className="flex items-center space-x-4 mt-1">
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          {item.type === 'file' ? formatFileSize((item as DocumentType).size || 0) : `${(item as DocumentFolder).documentCount} archivos`}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          {formatDate(item.updatedAt)}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          {(item as DocumentType).createdBy || 'Sistema'}
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    {item.type === 'file' && (
                      <>
                        <button className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors">
                          <Download className="h-4 w-4" />
                        </button>
                        <button className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors">
                          <Share className="h-4 w-4" />
                        </button>
                      </>
                    )}
                    <button className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors">
                      <Edit3 className="h-4 w-4" />
                    </button>
                    <button className="p-2 text-gray-400 hover:text-red-600 dark:hover:text-red-400 transition-colors">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Documents;
