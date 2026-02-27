import { useState, useEffect } from 'react';
import { tasksApi } from '../../api/tasks';
import type { Task, TaskStatus, TaskPriority } from '../../api/tasks';
import { useAuthStore } from '../../store/auth';
import { Plus, Search, CheckSquare, Clock, AlertCircle, AlertOctagon, CheckCircle2, Play, Circle, PauseCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const STATUS_TABS: { id: TaskStatus | 'all', label: string, icon: any }[] = [
    { id: 'all', label: 'Все', icon: Circle },
    { id: 'new', label: 'Новые', icon: AlertCircle },
    { id: 'in_progress', label: 'В работе', icon: Play },
    { id: 'waiting', label: 'Ожидают', icon: Clock },
    { id: 'review', label: 'На проверке', icon: AlertOctagon },
    { id: 'completed', label: 'Завершены', icon: CheckCircle2 },
    { id: 'frozen', label: 'Заморожены', icon: PauseCircle },
];

export function TasksList() {
    const { user } = useAuthStore();
    const [tasks, setTasks] = useState<Task[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [activeTab, setActiveTab] = useState<TaskStatus | 'all'>('all');
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        tasksApi.getAll()
            .then(data => {
                setTasks(data);
                setIsLoading(false);
            })
            .catch(error => {
                console.error("Failed to load tasks", error);
                // Mock fallback
                setTasks([
                    {
                        id: '1',
                        title: 'Оформить декларацию на оборудование',
                        description: 'Клиент ждет ГТД до среды',
                        priority: 'high',
                        status: 'in_progress',
                        deadline: '2025-10-15',
                        creatorId: 'u1',
                        companyId: 'comp1',
                        assignee: { id: 'u2', fullName: 'Алексей Декларант' },
                        createdAt: new Date().toISOString(),
                        updatedAt: new Date().toISOString()
                    },
                    {
                        id: '2',
                        title: 'Проверить платежи по сертификатам',
                        priority: 'normal',
                        status: 'new',
                        creatorId: 'u1',
                        companyId: 'comp1',
                        createdAt: new Date().toISOString(),
                        updatedAt: new Date().toISOString()
                    },
                    {
                        id: '3',
                        title: 'Срочный выпуск фуры',
                        priority: 'urgent',
                        status: 'waiting',
                        deadline: '2025-10-10',
                        creatorId: 'u1',
                        companyId: 'comp1',
                        assignee: { id: 'u2', fullName: 'Алексей Декларант' },
                        createdAt: new Date().toISOString(),
                        updatedAt: new Date().toISOString()
                    }
                ]);
                setIsLoading(false);
            });
    }, []);

    // Directors can see all tasks, others might only see their assigned tasks
    const visibleTasks = user?.role === 'director' || user?.role === 'admin'
        ? tasks
        : tasks.filter(t => t.assignee?.id === user?.id || t.creatorId === user?.id);

    const filteredTasks = visibleTasks.filter(t => {
        const matchesTab = activeTab === 'all' || t.status === activeTab;
        const matchesSearch =
            (t.title || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
            (t.assignee?.fullName || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
            (t.client?.name || '').toLowerCase().includes(searchTerm.toLowerCase());
        return matchesTab && matchesSearch;
    });

    const getPriorityStyle = (priority: TaskPriority) => {
        switch (priority) {
            case 'urgent': return 'bg-red-100 text-red-800 border-red-200';
            case 'high': return 'bg-orange-100 text-orange-800 border-orange-200';
            default: return 'bg-blue-100 text-blue-800 border-blue-200';
        }
    };

    const getStatusStyle = (status: TaskStatus) => {
        switch (status) {
            case 'completed': return 'bg-green-100 text-green-800';
            case 'in_progress': return 'bg-blue-100 text-blue-800';
            case 'waiting': return 'bg-yellow-100 text-yellow-800';
            case 'review': return 'bg-purple-100 text-purple-800';
            case 'frozen': return 'bg-gray-200 text-gray-800';
            case 'cancelled': return 'bg-red-100 text-red-800';
            default: return 'bg-gray-100 text-gray-800'; // new
        }
    };

    const getStatusLabel = (status: string) => {
        return STATUS_TABS.find(t => t.id === status)?.label || status;
    };

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight flex items-center gap-3">
                        <CheckSquare className="h-8 w-8 text-primary-600" />
                        Задачи
                    </h1>
                    <p className="text-gray-500 mt-1">Все поставленные задачи и поручения.</p>
                </div>
                <Link
                    to="/tasks/new"
                    className="flex items-center px-4 py-2 border border-transparent rounded-xl shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 transition-colors"
                >
                    <Plus className="h-4 w-4 mr-2" />
                    Поставить задачу
                </Link>
            </div>

            <div className="bg-white rounded-3xl shadow-sm border border-surface-100 glass overflow-hidden">
                {/* Tabs */}
                <div className="border-b border-gray-200 overflow-x-auto">
                    <nav className="-mb-px flex space-x-6 px-6" aria-label="Tabs">
                        {STATUS_TABS.map((tab) => {
                            const Icon = tab.icon;
                            return (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id as TaskStatus | 'all')}
                                    className={`
                                        whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center gap-2 transition-colors
                                        ${activeTab === tab.id
                                            ? 'border-primary-500 text-primary-600'
                                            : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                        }
                                    `}
                                >
                                    {Icon && <Icon className={`h-4 w-4 ${activeTab === tab.id ? 'text-primary-500' : 'text-gray-400'}`} />}
                                    {tab.label}
                                </button>
                            );
                        })}
                    </nav>
                </div>

                <div className="p-4 border-b border-surface-100 flex gap-4">
                    <div className="relative flex-1">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Search className="h-5 w-5 text-gray-400" />
                        </div>
                        <input
                            type="text"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="block w-full pl-10 pr-3 py-2 border border-gray-200 rounded-xl leading-5 bg-gray-50/50 placeholder-gray-400 focus:outline-none focus:bg-white focus:ring-1 focus:ring-primary-500 focus:border-primary-500 sm:text-sm transition-all"
                            placeholder="Поиск по названию или сотруднику..."
                        />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Задача</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Приоритет</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Статус</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Исполнитель</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Дедлайн</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {isLoading ? (
                                <tr><td colSpan={5} className="px-6 py-12 text-center text-gray-500">Загрузка...</td></tr>
                            ) : filteredTasks.length === 0 ? (
                                <tr><td colSpan={5} className="px-6 py-12 text-center text-gray-500">Задачи не найдены.</td></tr>
                            ) : filteredTasks.map((task) => (
                                <tr key={task.id} className="hover:bg-gray-50 transition-colors cursor-pointer group">
                                    <td className="px-6 py-4">
                                        <div className="flex flex-col">
                                            <span className="font-medium text-gray-900 group-hover:text-primary-600 transition-colors">
                                                {task.title}
                                            </span>
                                            {task.description && (
                                                <span className="text-sm text-gray-500 line-clamp-1">{task.description}</span>
                                            )}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getPriorityStyle(task.priority)}`}>
                                            {task.priority === 'urgent' ? 'Срочно' : task.priority === 'high' ? 'Высокий' : 'Обычный'}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusStyle(task.status)}`}>
                                            {getStatusLabel(task.status)}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 flex items-center gap-2">
                                        {task.assignee ? (
                                            <>
                                                <div className="h-6 w-6 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 text-xs font-bold">
                                                    {task.assignee.fullName.charAt(0)}
                                                </div>
                                                {task.assignee.fullName}
                                            </>
                                        ) : (
                                            <span className="text-gray-400 italic">Не назначен</span>
                                        )}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                        {task.deadline ? (
                                            <span className={new Date(task.deadline) < new Date() && task.status !== 'completed' ? 'text-red-600' : 'text-gray-900'}>
                                                {task.deadline}
                                            </span>
                                        ) : (
                                            <span className="text-gray-400">-</span>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
