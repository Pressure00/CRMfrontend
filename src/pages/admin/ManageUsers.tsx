import { useState, useEffect } from 'react';
import type { Employee } from '../../api/employees';
import { Users, Search, CheckCircle2, Ban, ShieldAlert, Mail } from 'lucide-react';

export function ManageUsers() {
    const [users, setUsers] = useState<Employee[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');

    const loadUsers = async () => {
        setIsLoading(true);
        try {
            // Mock API
            await new Promise(resolve => setTimeout(resolve, 600));
            setCompanies([
                { id: 'u1', fullName: 'Иванов И.И.', email: 'ivanov@email.com', role: 'director', isBlocked: false, companyId: 'c1', activeTaskCount: 0, completedTaskCount: 0 },
                { id: 'u2', fullName: 'Петров П.П.', email: 'petrov@email.com', role: 'declarant', isBlocked: false, companyId: 'c1', activeTaskCount: 0, completedTaskCount: 0 },
                { id: 'u3', fullName: 'Сидоров С.С.', email: 'sidorov@email.com', role: 'senior', isBlocked: true, companyId: 'c2', activeTaskCount: 0, completedTaskCount: 0 },
                { id: 'u4', fullName: 'Алексеева А.А.', email: 'alekseeva@email.com', role: 'certification', isBlocked: false, companyId: 'c3', activeTaskCount: 0, completedTaskCount: 0 },
            ]);
        } catch (error) {
            console.error('Failed to load users');
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        loadUsers();
    }, []);

    const handleBlockToggle = async (userId: string, currentStatus: boolean, userRole: string) => {
        if (userRole === 'admin') {
            alert('Невозможно заблокировать системного администратора.');
            return;
        }

        if (!window.confirm(`Вы уверены, что хотите ${currentStatus ? 'разблокировать' : 'заблокировать'} этого пользователя на уровне системы?`)) return;

        try {
            // await adminApi.toggleUserBlock(userId, !currentStatus);
            setUsers(prev => prev.map(u => u.id === userId ? { ...u, isBlocked: !currentStatus } : u));
        } catch (error) {
            alert('Ошибка изменения статуса');
        }
    };

    const formatRole = (role: string) => {
        switch (role) {
            case 'admin': return 'Системный Администратор';
            case 'director': return 'Директор';
            case 'senior': return 'Руководитель отдела';
            case 'declarant': return 'Декларант';
            case 'certification': return 'Специалист по сертификации';
            default: return role;
        }
    };

    const filteredUsers = users.filter(u =>
        u.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        u.email.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight flex items-center gap-3">
                        <Users className="h-8 w-8 text-primary-600" />
                        Пользователи системы
                    </h1>
                    <p className="text-gray-500 mt-1">Глобальное управление всеми зарегистрированными пользователями.</p>
                </div>
            </div>

            <div className="bg-white rounded-3xl shadow-sm border border-surface-100 overflow-hidden glass">
                <div className="p-6 border-b border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-4">
                    <div className="relative w-full sm:max-w-md">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Search className="h-5 w-5 text-gray-400" />
                        </div>
                        <input
                            type="text"
                            placeholder="Поиск по ФИО или Email..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="block w-full pl-10 pr-3 py-2 border border-gray-200 rounded-xl leading-5 bg-gray-50 placeholder-gray-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-primary-500 focus:border-primary-500 sm:text-sm transition-colors"
                        />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    {isLoading ? (
                        <div className="text-center py-20 text-gray-500 font-medium animate-pulse">
                            Загрузка списка пользователей...
                        </div>
                    ) : filteredUsers.length === 0 ? (
                        <div className="text-center py-20 text-gray-500">
                            Пользователи не найдены
                        </div>
                    ) : (
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                                        Пользователь
                                    </th>
                                    <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                                        Роль / Компания
                                    </th>
                                    <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                                        Статус
                                    </th>
                                    <th scope="col" className="relative px-6 py-4">
                                        <span className="sr-only">Действия</span>
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-100">
                                {filteredUsers.map((user) => (
                                    <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center">
                                                <div className="relative">
                                                    <img
                                                        className="h-10 w-10 rounded-full object-cover shadow-sm bg-gray-100"
                                                        src={`https://ui-avatars.com/api/?name=${encodeURIComponent(user.fullName)}&background=random`}
                                                        alt=""
                                                    />
                                                    {user.role === 'admin' && (
                                                        <div className="absolute -top-1 -right-1 bg-amber-500 rounded-full p-0.5 shadow-sm">
                                                            <ShieldAlert className="w-3 h-3 text-white" />
                                                        </div>
                                                    )}
                                                </div>
                                                <div className="ml-4">
                                                    <div className="text-sm font-semibold text-gray-900">{user.fullName}</div>
                                                    <div className="text-sm text-gray-500 flex items-center gap-1">
                                                        <Mail className="w-3 h-3" />
                                                        {user.email}
                                                    </div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm text-gray-900 font-medium">{formatRole(user.role)}</div>
                                            <div className="text-sm text-gray-500">ID Компании: {user.companyId || 'Системная'}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            {user.isBlocked ? (
                                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                                                    <Ban className="w-3 h-3 mr-1" /> Заблокирован
                                                </span>
                                            ) : (
                                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                                    <CheckCircle2 className="w-3 h-3 mr-1" /> Активен
                                                </span>
                                            )}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                            <div className="flex items-center justify-end">
                                                <button
                                                    onClick={() => handleBlockToggle(user.id, user.isBlocked || false, user.role)}
                                                    className={`inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded-lg text-white ${user.isBlocked ? 'bg-amber-600 hover:bg-amber-700' : 'bg-red-600 hover:bg-red-700'} shadow-sm transition-colors`}
                                                    disabled={user.role === 'admin'}
                                                >
                                                    {user.isBlocked ? 'Разблокировать' : 'Заблокировать'}
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </div>
        </div>
    );
}
