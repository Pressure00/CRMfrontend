import { useState, useEffect } from 'react';
import { documentsApi } from '../../api/documents';
import type { Document } from '../../api/documents';
import {
    Folder,
    FileText,
    Upload,
    FolderPlus,
    Search,
    MoreVertical,
    ChevronRight,
    Home
} from 'lucide-react';

export function DocumentsList() {
    const [documents, setDocuments] = useState<Document[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [currentFolderId, setCurrentFolderId] = useState<string | null>(null);
    const [breadcrumbs, setBreadcrumbs] = useState<{ id: string | null, name: string }[]>([
        { id: null, name: 'Корневая папка' }
    ]);

    const loadDocuments = (folderId: string | null) => {
        setIsLoading(true);
        documentsApi.getAll(folderId)
            .then(data => {
                setDocuments(data);
                setIsLoading(false);
            })
            .catch(error => {
                console.error("Failed to load documents", error);
                // Mock fallback
                setDocuments([
                    {
                        id: 'f1',
                        name: 'Декларации 2025',
                        type: 'folder',
                        ownerId: 'u1',
                        companyId: 'comp1',
                        createdAt: new Date().toISOString(),
                        updatedAt: new Date().toISOString()
                    },
                    {
                        id: 'f2',
                        name: 'Уставные документы',
                        type: 'folder',
                        ownerId: 'u1',
                        companyId: 'comp1',
                        createdAt: new Date().toISOString(),
                        updatedAt: new Date().toISOString()
                    },
                    {
                        id: 'doc1',
                        name: 'Инвойс №123 от 20.12.pdf',
                        type: 'file',
                        mimeType: 'application/pdf',
                        size: 1024 * 1024 * 2.5, // 2.5MB
                        ownerId: 'u2',
                        owner: { id: 'u2', fullName: 'Алексей Декларант' },
                        companyId: 'comp1',
                        createdAt: new Date().toISOString(),
                        updatedAt: new Date().toISOString()
                    }
                ]);
                setIsLoading(false);
            });
    };

    useEffect(() => {
        loadDocuments(currentFolderId);
    }, [currentFolderId]);

    const handleNavigate = (folderId: string, folderName: string) => {
        setCurrentFolderId(folderId);
        setBreadcrumbs([...breadcrumbs, { id: folderId, name: folderName }]);
    };

    const handleBreadcrumbClick = (folderId: string | null, index: number) => {
        setCurrentFolderId(folderId);
        setBreadcrumbs(breadcrumbs.slice(0, index + 1));
    };

    const formatSize = (bytes?: number) => {
        if (!bytes) return '--';
        const mb = bytes / (1024 * 1024);
        if (mb >= 1) return `${mb.toFixed(1)} MB`;
        const kb = bytes / 1024;
        return `${kb.toFixed(0)} KB`;
    };

    const filteredDocs = documents.filter(d =>
        d.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Sort: folders first, then files, alphabetically
    const sortedDocs = [...filteredDocs].sort((a, b) => {
        if (a.type === 'folder' && b.type === 'file') return -1;
        if (a.type === 'file' && b.type === 'folder') return 1;
        return a.name.localeCompare(b.name);
    });

    return (
        <div className="space-y-6 animate-in fade-in duration-500 pb-12">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight flex items-center gap-3">
                        <Folder className="h-8 w-8 text-primary-600" />
                        Документы
                    </h1>
                    <p className="text-gray-500 mt-1">Файловое хранилище компании и общий доступ.</p>
                </div>
                <div className="flex items-center gap-3">
                    <button className="flex items-center px-4 py-2 bg-white border border-gray-200 rounded-xl shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
                        <FolderPlus className="h-4 w-4 mr-2" />
                        Новая папка
                    </button>
                    <button className="flex items-center px-4 py-2 border border-transparent rounded-xl shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 transition-colors">
                        <Upload className="h-4 w-4 mr-2" />
                        Загрузить файлы
                    </button>
                </div>
            </div>

            <div className="bg-white rounded-3xl shadow-sm border border-surface-100 glass overflow-hidden flex flex-col h-[calc(100vh-12rem)] min-h-[500px]">

                {/* Toolbar & Breadcrumbs */}
                <div className="p-4 border-b border-surface-100 flex flex-col sm:flex-row justify-between items-center gap-4 bg-gray-50/50">
                    <div className="flex items-center space-x-2 text-sm text-gray-600 overflow-x-auto w-full pb-1 sm:pb-0">
                        {breadcrumbs.map((crumb, idx) => (
                            <div key={crumb.id || 'root'} className="flex items-center whitespace-nowrap">
                                <button
                                    onClick={() => handleBreadcrumbClick(crumb.id, idx)}
                                    className={`hover:text-primary-600 hover:underline transition-colors ${idx === breadcrumbs.length - 1 ? 'font-semibold text-gray-900' : ''}`}
                                >
                                    {crumb.id === null ? <Home className="h-4 w-4" /> : crumb.name}
                                </button>
                                {idx < breadcrumbs.length - 1 && (
                                    <ChevronRight className="h-4 w-4 mx-2 text-gray-400 flex-shrink-0" />
                                )}
                            </div>
                        ))}
                    </div>

                    <div className="relative w-full sm:w-64 flex-shrink-0">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Search className="h-4 w-4 text-gray-400" />
                        </div>
                        <input
                            type="text"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="block w-full pl-9 pr-3 py-2 border border-gray-200 rounded-xl leading-5 bg-white placeholder-gray-400 focus:outline-none focus:bg-white focus:ring-1 focus:ring-primary-500 focus:border-primary-500 sm:text-sm transition-all shadow-sm"
                            placeholder="Поиск файлов..."
                        />
                    </div>
                </div>

                {/* File Grid / List */}
                <div className="flex-1 overflow-y-auto p-4">
                    {isLoading ? (
                        <div className="h-full flex items-center justify-center text-gray-500">Загрузка...</div>
                    ) : sortedDocs.length === 0 ? (
                        <div className="h-full flex flex-col items-center justify-center text-gray-500 space-y-4">
                            <Folder className="h-16 w-16 text-gray-300" />
                            <p>Эта папка пуста</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
                            {sortedDocs.map(doc => (
                                <div
                                    key={doc.id}
                                    onDoubleClick={() => doc.type === 'folder' ? handleNavigate(doc.id, doc.name) : null}
                                    className="group relative flex flex-col items-center p-4 rounded-2xl hover:bg-primary-50 border border-transparent hover:border-primary-100 transition-all cursor-pointer text-center"
                                >
                                    <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button className="p-1 hover:bg-white rounded-md text-gray-500 hover:text-gray-900 shadow-sm">
                                            <MoreVertical className="h-4 w-4" />
                                        </button>
                                    </div>

                                    {doc.type === 'folder' ? (
                                        <Folder className="h-16 w-16 text-primary-300 mb-3 group-hover:text-primary-400 transition-colors fill-primary-50/50" />
                                    ) : (
                                        <FileText className="h-16 w-16 text-gray-400 mb-3 group-hover:text-gray-500 transition-colors" />
                                    )}

                                    <span className="text-sm font-medium text-gray-900 line-clamp-2 w-full break-words">
                                        {doc.name}
                                    </span>

                                    {doc.type === 'file' && (
                                        <span className="text-xs text-gray-500 mt-1">
                                            {formatSize(doc.size)}
                                        </span>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
