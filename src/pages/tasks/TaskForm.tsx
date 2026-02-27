import { useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { tasksApi } from '../../api/tasks';
import type { TaskStatus, TaskPriority } from '../../api/tasks';
import { Save, ArrowLeft, CheckSquare } from 'lucide-react';
import { Link } from 'react-router-dom';

const PRIORITIES: { id: TaskPriority; label: string }[] = [
    { id: 'normal', label: 'Обычный' },
    { id: 'high', label: 'Высокий' },
    { id: 'urgent', label: 'Срочно' },
];

const STATUSES: { id: TaskStatus; label: string }[] = [
    { id: 'new', label: 'Новая' },
    { id: 'in_progress', label: 'В работе' },
    { id: 'waiting', label: 'Ожидает' },
    { id: 'review', label: 'На проверке' },
    { id: 'completed', label: 'Выполнена' },
];

export function TaskForm() {
    const navigate = useNavigate();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState('');

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        priority: 'normal' as TaskPriority,
        status: 'new' as TaskStatus,
        deadline: '',
        assigneeId: '',
        clientId: '',
        companyId: 'comp1', // would be set from user context
    });

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError('');

        try {
            await tasksApi.create(formData);
            navigate('/tasks');
        } catch (err) {
            console.error(err);
            setError('Не удалось создать задачу. Проверьте консоль.');
            setIsSubmitting(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <Link to="/tasks" className="p-2 hover:bg-white rounded-full transition-colors">
                        <ArrowLeft className="h-6 w-6 text-gray-500" />
                    </Link>
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                            <CheckSquare className="h-6 w-6 text-primary-600" />
                            Новая задача
                        </h1>
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-3xl shadow-sm border border-surface-100 p-8 glass">
                <form onSubmit={handleSubmit} className="space-y-8">

                    <div>
                        <h3 className="text-lg font-medium leading-6 text-gray-900 border-b border-gray-100 pb-2 mb-4">Основные данные</h3>
                        <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-2">

                            <div className="sm:col-span-2">
                                <label className="block text-sm font-medium text-gray-700">Название задачи *</label>
                                <input
                                    type="text"
                                    required
                                    value={formData.title}
                                    onChange={e => setFormData({ ...formData, title: e.target.value })}
                                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-xl shadow-sm focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                                    placeholder="Опишите кратко суть задачи..."
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700">Исполнитель (Сотрудник)</label>
                                <select
                                    value={formData.assigneeId}
                                    onChange={e => setFormData({ ...formData, assigneeId: e.target.value })}
                                    className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-xl border shadow-sm"
                                >
                                    <option value="">Не назначен (взять в работу)</option>
                                    <option value="u2">Алексей Декларант</option>
                                    <option value="u3">Мария Сертификаты</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700">Дедлайн</label>
                                <input
                                    type="date"
                                    value={formData.deadline}
                                    onChange={e => setFormData({ ...formData, deadline: e.target.value })}
                                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-xl shadow-sm focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700">Приоритет</label>
                                <select
                                    value={formData.priority}
                                    onChange={e => setFormData({ ...formData, priority: e.target.value as TaskPriority })}
                                    className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-xl border shadow-sm"
                                >
                                    {PRIORITIES.map(p => <option key={p.id} value={p.id}>{p.label}</option>)}
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700">Статус при создании</label>
                                <select
                                    value={formData.status}
                                    onChange={e => setFormData({ ...formData, status: e.target.value as TaskStatus })}
                                    className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-xl border shadow-sm"
                                >
                                    {STATUSES.map(s => <option key={s.id} value={s.id}>{s.label}</option>)}
                                </select>
                            </div>

                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700">Подробное описание задачи</label>
                        <div className="mt-1">
                            <textarea
                                rows={4}
                                value={formData.description}
                                onChange={e => setFormData({ ...formData, description: e.target.value })}
                                className="shadow-sm focus:ring-primary-500 focus:border-primary-500 block w-full sm:text-sm border-gray-300 rounded-xl"
                                placeholder="Добавьте контекст, ссылки на документы или специфические инструкции..."
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700">Связи</label>
                        <div className="mt-2 text-sm text-gray-500 bg-gray-50 p-4 rounded-xl border border-gray-200 flex gap-4">
                            <button type="button" className="text-primary-600 font-medium hover:underline">
                                + Привязать клиента
                            </button>
                            <button type="button" className="text-primary-600 font-medium hover:underline">
                                + Привязать документы / декларацию
                            </button>
                        </div>
                    </div>

                    {error && <p className="text-sm text-red-600">{error}</p>}

                    <div className="pt-5 border-t border-gray-200">
                        <div className="flex justify-end gap-3">
                            <button
                                type="button"
                                onClick={() => navigate('/tasks')}
                                className="bg-white py-2.5 px-4 border border-gray-300 rounded-xl shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-colors"
                            >
                                Отмена
                            </button>
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="inline-flex justify-center py-2.5 px-6 border border-transparent shadow-sm text-sm font-medium rounded-xl text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50 transition-colors"
                            >
                                {isSubmitting ? 'Сохранение...' : 'Поставить задачу'}
                                {!isSubmitting && <Save className="ml-2 h-4 w-4" />}
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
}
