import { useState, useEffect } from 'react';
import type { PartnerCompany } from '../../api/partners';
import { Building2, Search, CheckCircle2, Trash2, Ban } from 'lucide-react';

interface AdminCompany extends PartnerCompany {
    region: string;
    isBlocked: boolean;
}

export function ManageCompanies() {
    const [companies, setCompanies] = useState<AdminCompany[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');

    const loadCompanies = async () => {
        setIsLoading(true);
        try {
            // Mock API
            // const data = await adminApi.getCompanies();
            await new Promise(resolve => setTimeout(resolve, 600));
            setCompanies([
                { id: 'c1', name: 'ООО ТрансЛогистика', inn: '7701234567', region: 'Москва', status: 'verified', isBlocked: false, requestedAt: '' },
                { id: 'c2', name: 'ИП Смирнов А.В.', inn: '7809876543', region: 'Санкт-Петербург', status: 'pending', isBlocked: false, requestedAt: '' },
                { id: 'c3', name: 'ЗАО Северный Ветер', inn: '5401122334', region: 'Новосибирск', status: 'verified', isBlocked: true, requestedAt: '' },
            ]);
        } catch (error) {
            console.error('Failed to load companies');
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        loadCompanies();
    }, []);

    const handleBlockToggle = async (companyId: string, currentStatus: boolean) => {
        if (!window.confirm(`Вы уверены, что хотите ${currentStatus ? 'разблокировать' : 'заблокировать'} эту компанию?`)) return;

        try {
            // await adminApi.toggleCompanyBlock(companyId, !currentStatus);
            setCompanies(prev => prev.map(c => c.id === companyId ? { ...c, isBlocked: !currentStatus } : c));
        } catch (error) {
            alert('Ошибка изменения статуса');
        }
    };

    const handleDelete = async (companyId: string) => {
        if (!window.confirm('ВНИМАНИЕ: Вы уверены, что хотите безвозвратно удалить эту компанию и все связанные данные?')) return;

        try {
            // await adminApi.deleteCompany(companyId);
            setCompanies(prev => prev.filter(c => c.id !== companyId));
        } catch (error) {
            alert('Ошибка удаления компании');
        }
    };

    const filteredCompanies = companies.filter(c =>
        c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.inn.includes(searchQuery)
    );

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight flex items-center gap-3">
                        <Building2 className="h-8 w-8 text-primary-600" />
                        Компании
                    </h1>
                    <p className="text-gray-500 mt-1">Управление всеми компаниями зарегистрированными в системе.</p>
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
                            placeholder="Поиск по названию или ИНН..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="block w-full pl-10 pr-3 py-2 border border-gray-200 rounded-xl leading-5 bg-gray-50 placeholder-gray-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-primary-500 focus:border-primary-500 sm:text-sm transition-colors"
                        />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    {isLoading ? (
                        <div className="text-center py-20 text-gray-500 font-medium animate-pulse">
                            Загрузка списка компаний...
                        </div>
                    ) : filteredCompanies.length === 0 ? (
                        <div className="text-center py-20 text-gray-500">
                            Компании не найдены
                        </div>
                    ) : (
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                                        Компания
                                    </th>
                                    <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                                        ИНН / Регион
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
                                {filteredCompanies.map((company) => (
                                    <tr key={company.id} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center">
                                                <div className="flex-shrink-0 h-10 w-10 bg-primary-50 text-primary-600 rounded-xl flex items-center justify-center font-bold text-lg">
                                                    {company.name.charAt(0).toUpperCase()}
                                                </div>
                                                <div className="ml-4">
                                                    <div className="text-sm font-semibold text-gray-900">{company.name}</div>
                                                    <div className="text-sm text-gray-500">ID: {company.id}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm text-gray-900 font-mono">{company.inn}</div>
                                            <div className="text-sm text-gray-500">{company.region}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            {company.isBlocked ? (
                                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                                                    <Ban className="w-3 h-3 mr-1" /> Заблокирована
                                                </span>
                                            ) : (
                                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                                    <CheckCircle2 className="w-3 h-3 mr-1" /> Активна
                                                </span>
                                            )}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                            <div className="flex items-center justify-end gap-3 opacity-0 group-hover:opacity-100 transition-opacity" style={{ opacity: 1 }}> {/* Force visible for admin */}
                                                <button
                                                    onClick={() => handleBlockToggle(company.id, company.isBlocked || false)}
                                                    className={`inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded-lg text-white ${company.isBlocked ? 'bg-amber-600 hover:bg-amber-700' : 'bg-red-600 hover:bg-red-700'} shadow-sm transition-colors`}
                                                >
                                                    {company.isBlocked ? 'Разблокировать' : 'Заблокировать'}
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(company.id)}
                                                    className="text-gray-400 hover:text-red-600 transition-colors"
                                                    title="Удалить компанию"
                                                >
                                                    <Trash2 className="h-5 w-5" />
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
