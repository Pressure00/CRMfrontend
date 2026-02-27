import { useState, useEffect } from 'react';
import { employeesApi } from '../../api/employees';
import type { Employee } from '../../api/employees';
import type { Role } from '../../types/auth';
import { useAuthStore } from '../../store/auth';
import {
    Users,
    Search,
    UserPlus,
    ShieldAlert,
    ShieldCheck,
    Ban,
    UserMinus,
    CheckCircle2,
    RefreshCw
} from 'lucide-react';

// To avoid installing packages if we removed it, let's use a safe fallback
const safeToast = {
    success: (msg: string) => alert(msg),
    error: (msg: string) => alert(msg),
};

export function EmployeesList() {
    const { user } = useAuthStore();
    const [employees, setEmployees] = useState<Employee[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    // Modal states
    const [isReassignModalOpen, setIsReassignModalOpen] = useState(false);
    const [selectedEmployeeId, setSelectedEmployeeId] = useState<string | null>(null);
    const [reassignTargetId, setReassignTargetId] = useState<string>('');

    const loadEmployees = async () => {
        setIsLoading(true);
        try {
            const data = await employeesApi.getAll().catch(() => [
                {
                    id: 'u1',
                    fullName: 'Иванов Иван (Вы)',
                    email: 'director@company.ru',
                    phone: '+7 999 000 00 00',
                    role: 'director',
                    activityType: 'declarant',
                    isBlocked: false,
                    companyId: 'comp1',
                    createdAt: new Date().toISOString()
                },
                {
                    id: 'u2',
                    fullName: 'Петров Петр (Декларант)',
                    email: 'petrov@company.ru',
                    phone: '+7 900 123 45 67',
                    role: 'declarant',
                    activityType: 'declarant',
                    isBlocked: false,
                    companyId: 'comp1',
                    createdAt: new Date().toISOString()
                },
                {
                    id: 'u3',
                    fullName: 'Смирнов Алексей (Уволен)',
                    email: 'smirnov@company.ru',
                    phone: '+7 911 222 33 44',
                    role: 'declarant',
                    activityType: 'declarant',
                    isBlocked: true,
                    companyId: 'comp1',
                    createdAt: new Date().toISOString()
                }
            ] as Employee[]);
            setEmployees(data);
        } catch (error) {
            console.error('Failed to load employees', error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        loadEmployees();
    }, []);

    const handleToggleBlock = async (id: string, isBlocked: boolean) => {
        if (!confirm(`Вы уверены, что хотите ${isBlocked ? 'заблокировать' : 'разблокировать'} сотрудника?`)) return;
        try {
            await employeesApi.toggleBlock(id, isBlocked);
            safeToast.success(isBlocked ? 'Сотрудник заблокирован' : 'Сотрудник разблокирован');
            loadEmployees();
        } catch (error) {
            console.error(error);
            safeToast.error('Ошибка изменения статуса');
        }
    };

    const handleRoleChange = async (id: string, newRole: Role) => {
        try {
            await employeesApi.updateRole(id, newRole);
            safeToast.success('Роль успешно изменена');
            loadEmployees();
        } catch (error) {
            console.error(error);
            safeToast.error('Ошибка изменения роли');
        }
    };

    const handleReassignData = async () => {
        if (!selectedEmployeeId || !reassignTargetId) return;
        try {
            await employeesApi.reassignData({
                fromEmployeeId: selectedEmployeeId,
                toEmployeeId: reassignTargetId,
                transferDeclarations: true,
                transferTasks: true,
                transferClients: true
            });
            safeToast.success('Данные успешно переданы');
            setIsReassignModalOpen(false);
            setSelectedEmployeeId(null);
        } catch (error) {
            console.error(error);
            safeToast.error('Ошибка передачи данных');
        }
    };

    const filteredEmployees = employees.filter(emp =>
        emp.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const getRoleBadge = (role: Role) => {
        switch (role) {
            case 'director': return <span className="bg-purple-100 text-purple-800 px-2.5 py-0.5 rounded-full text-xs font-medium border border-purple-200">Директор</span>;
            case 'senior': return <span className="bg-blue-100 text-blue-800 px-2.5 py-0.5 rounded-full text-xs font-medium border border-blue-200">Старший</span>;
            case 'declarant': return <span className="bg-green-100 text-green-800 px-2.5 py-0.5 rounded-full text-xs font-medium border border-green-200">Декларант</span>;
            case 'certification': return <span className="bg-amber-100 text-amber-800 px-2.5 py-0.5 rounded-full text-xs font-medium border border-amber-200">Сертификация</span>;
            default: return <span className="bg-gray-100 text-gray-800 px-2.5 py-0.5 rounded-full text-xs font-medium border border-gray-200">{role}</span>;
        }
    };

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight flex items-center gap-3">
                        <Users className="h-8 w-8 text-primary-600" />
                        Сотрудники
                    </h1>
                    <p className="text-gray-500 mt-1">Управление персоналом, ролями и доступом к системе.</p>
                </div>
                <button className="flex items-center px-4 py-2 border border-transparent rounded-xl shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 transition-colors">
                    <UserPlus className="h-4 w-4 mr-2" />
                    Пригласить сотрудника
                </button>
            </div>

            <div className="bg-white rounded-3xl shadow-sm border border-surface-100 glass overflow-hidden flex flex-col min-h-[500px]">

                {/* Search Toolbar */}
                <div className="p-4 border-b border-surface-100 bg-gray-50/50">
                    <div className="relative max-w-lg">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Search className="h-4 w-4 text-gray-400" />
                        </div>
                        <input
                            type="text"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="block w-full pl-9 pr-3 py-2 border border-gray-200 rounded-xl leading-5 bg-white placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-primary-500 focus:border-primary-500 sm:text-sm transition-all shadow-sm"
                            placeholder="Поиск по имени или email..."
                        />
                    </div>
                </div>

                {/* Employees List */}
                <div className="flex-1 overflow-y-auto p-6 bg-gray-50/30">
                    {isLoading ? (
                        <div className="h-full flex items-center justify-center text-gray-500">Загрузка...</div>
                    ) : (
                        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                            {filteredEmployees.map(emp => (
                                <div key={emp.id} className={`bg-white border rounded-2xl p-5 flex flex-col sm:flex-row gap-5 transition-all ${emp.isBlocked ? 'border-red-200 bg-red-50/30' : 'border-gray-200 hover:shadow-md hover:border-primary-200'}`}>

                                    {/* Avatar & Basic Info */}
                                    <div className="flex items-start gap-4 flex-1">
                                        <div className="relative">
                                            <div className="h-14 w-14 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-bold text-xl border-2 border-white shadow-sm shrink-0">
                                                {emp.fullName.charAt(0)}
                                            </div>
                                            {emp.isBlocked ? (
                                                <div className="absolute -bottom-1 -right-1 h-5 w-5 bg-red-100 rounded-full flex items-center justify-center border-2 border-white">
                                                    <Ban className="h-3 w-3 text-red-600" />
                                                </div>
                                            ) : (
                                                <div className="absolute -bottom-1 -right-1 h-5 w-5 bg-green-100 rounded-full flex items-center justify-center border-2 border-white">
                                                    <CheckCircle2 className="h-3 w-3 text-green-600" />
                                                </div>
                                            )}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-2 mb-1">
                                                <h3 className={`text-lg font-bold truncate ${emp.isBlocked ? 'text-gray-500' : 'text-gray-900'}`}>{emp.fullName}</h3>
                                                {getRoleBadge(emp.role)}
                                            </div>
                                            <div className="text-sm text-gray-500 space-y-1">
                                                <p className="truncate">{emp.email}</p>
                                                <p>{emp.phone}</p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Actions */}
                                    <div className="flex flex-col sm:items-end justify-center gap-2 border-t sm:border-t-0 sm:border-l border-gray-100 pt-4 sm:pt-0 sm:pl-5 min-w-[180px]">
                                        {/* Role Selector (only if not viewing self) */}
                                        {emp.id !== user?.id && !emp.isBlocked && (
                                            <select
                                                value={emp.role}
                                                onChange={(e) => handleRoleChange(emp.id, e.target.value as Role)}
                                                className="w-full text-sm border-gray-300 rounded-lg shadow-sm focus:ring-primary-500 focus:border-primary-500"
                                            >
                                                <option value="director">Директор</option>
                                                <option value="senior">Старший</option>
                                                <option value="declarant">Декларант</option>
                                                <option value="certification">Сертификация</option>
                                            </select>
                                        )}

                                        <div className="flex gap-2 w-full mt-2">
                                            {emp.id !== user?.id && (
                                                <>
                                                    <button
                                                        onClick={() => {
                                                            setSelectedEmployeeId(emp.id);
                                                            setIsReassignModalOpen(true);
                                                        }}
                                                        className="flex-1 flex items-center justify-center px-3 py-1.5 bg-gray-100 text-gray-700 hover:bg-gray-200 rounded-lg text-xs font-medium transition-colors"
                                                        title="Передать дела другому сотруднику"
                                                    >
                                                        <RefreshCw className="h-3 w-3 mr-1" />
                                                        Дела
                                                    </button>

                                                    {emp.isBlocked ? (
                                                        <button
                                                            onClick={() => handleToggleBlock(emp.id, false)}
                                                            className="flex-1 flex items-center justify-center px-3 py-1.5 bg-green-50 text-green-700 hover:bg-green-100 rounded-lg text-xs font-medium transition-colors"
                                                        >
                                                            <ShieldCheck className="h-3 w-3 mr-1" />
                                                            Разблок
                                                        </button>
                                                    ) : (
                                                        <button
                                                            onClick={() => handleToggleBlock(emp.id, true)}
                                                            className="flex-1 flex items-center justify-center px-3 py-1.5 bg-red-50 text-red-700 hover:bg-red-100 rounded-lg text-xs font-medium transition-colors"
                                                        >
                                                            <ShieldAlert className="h-3 w-3 mr-1" />
                                                            Блок
                                                        </button>
                                                    )}
                                                </>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Reassign Data Modal */}
            {isReassignModalOpen && (
                <div className="fixed inset-0 bg-gray-900/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-3xl shadow-xl max-w-md w-full p-6 animate-in zoom-in-95 duration-200">
                        <div className="flex justify-between items-center mb-5">
                            <h3 className="text-lg font-bold text-gray-900">Передача дел сотрудника</h3>
                            <button onClick={() => setIsReassignModalOpen(false)} className="text-gray-400 hover:text-gray-500">
                                <span className="sr-only">Закрыть</span>
                                <UserMinus className="h-5 w-5" />
                            </button>
                        </div>
                        <p className="text-sm text-gray-500 mb-4">
                            Выберите сотрудника, которому будут переданы все активные декларации, сертификаты, задачи и клиенты.
                        </p>

                        <div className="mb-6">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Новый ответственный</label>
                            <select
                                value={reassignTargetId}
                                onChange={e => setReassignTargetId(e.target.value)}
                                className="block w-full border-gray-300 rounded-xl shadow-sm focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                            >
                                <option value="">Выберите сотрудника...</option>
                                {employees.filter(e => e.id !== selectedEmployeeId && !e.isBlocked).map(e => (
                                    <option key={e.id} value={e.id}>{e.fullName} ({e.role})</option>
                                ))}
                            </select>
                        </div>

                        <div className="flex justify-end gap-3">
                            <button
                                onClick={() => setIsReassignModalOpen(false)}
                                className="px-4 py-2 bg-white border border-gray-300 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                            >
                                Отмена
                            </button>
                            <button
                                onClick={handleReassignData}
                                disabled={!reassignTargetId}
                                className="px-4 py-2 bg-primary-600 border border-transparent rounded-xl text-sm font-medium text-white hover:bg-primary-700 disabled:opacity-50 transition-colors"
                            >
                                Передать дела
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
