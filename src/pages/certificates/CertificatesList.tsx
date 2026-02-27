import { useState, useEffect } from 'react';
import { certificatesApi } from '../../api/certificates';
import type { Certificate } from '../../api/certificates';
import { useAuthStore } from '../../store/auth';
import { Plus, Search, ShieldCheck, Clock, CheckCircle2, AlertCircle, XCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const STATUS_TABS = [
    { id: 'all', label: 'Все' },
    { id: 'pending_review', label: 'На рассмотрении', icon: Clock },
    { id: 'waiting_payment', label: 'Ожидает оплаты', icon: AlertCircle },
    { id: 'in_progress', label: 'В работе', icon: Clock },
    { id: 'completed', label: 'Готово', icon: CheckCircle2 },
    { id: 'rejected', label: 'Отклонено', icon: XCircle },
];

export function CertificatesList() {
    const { user } = useAuthStore();
    const [certificates, setCertificates] = useState<Certificate[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');

    const roleType = user?.activityType === 'certification' ? 'certification' : 'declarant';

    useEffect(() => {
        certificatesApi.getAll(roleType)
            .then(data => {
                setCertificates(data);
                setIsLoading(false);
            })
            .catch(error => {
                console.error("Failed to load certificates", error);
                // Mock fallback
                setCertificates([
                    {
                        id: '1',
                        status: 'in_progress',
                        type: 'Сертификат Соответствия',
                        deadline: '2025-12-30',
                        clientId: 'c1',
                        client: { id: 'c1', name: 'ООО РОМАШКА', inn: '123', directorName: 'Д' },
                        declarantCompanyId: 'd1',
                        certificationCompanyId: 'cert1',
                        createdAt: new Date().toISOString(),
                        updatedAt: new Date().toISOString()
                    },
                    {
                        id: '2',
                        status: 'completed',
                        number: 'CERT-002',
                        type: 'Декларация Соответствия',
                        deadline: '2025-11-15',
                        clientId: 'c2',
                        client: { id: 'c2', name: 'ЗАО ВЕКТОР', inn: '456', directorName: 'Д' },
                        declarantCompanyId: 'd1',
                        certificationCompanyId: 'cert1',
                        createdAt: new Date().toISOString(),
                        updatedAt: new Date().toISOString()
                    }
                ]);
                setIsLoading(false);
            });
    }, [roleType]);

    const filteredCertificates = certificates.filter(c => {
        const matchesTab = activeTab === 'all' || c.status === activeTab;
        const matchesSearch =
            (c.number || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
            (c.client?.name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
            c.type.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesTab && matchesSearch;
    });

    const getStatusStyle = (status: string) => {
        switch (status) {
            case 'completed': return 'bg-green-100 text-green-800';
            case 'in_progress': return 'bg-blue-100 text-blue-800';
            case 'waiting_payment': return 'bg-yellow-100 text-yellow-800';
            case 'pending_review': return 'bg-orange-100 text-orange-800';
            case 'rejected': return 'bg-red-100 text-red-800';
            default: return 'bg-gray-100 text-gray-800';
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
                        <ShieldCheck className="h-8 w-8 text-primary-600" />
                        Сертификаты
                    </h1>
                    <p className="text-gray-500 mt-1">
                        {roleType === 'declarant' ? 'Управление вашими запросами на сертификацию.' : 'Входящие запросы на сертификацию.'}
                    </p>
                </div>
                {roleType === 'declarant' && (
                    <Link
                        to="/certificates/new"
                        className="flex items-center px-4 py-2 border border-transparent rounded-xl shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 transition-colors"
                    >
                        <Plus className="h-4 w-4 mr-2" />
                        Новый запрос
                    </Link>
                )}
            </div>

            <div className="bg-white rounded-3xl shadow-sm border border-surface-100 glass overflow-hidden">
                {/* Tabs */}
                <div className="border-b border-gray-200 overflow-x-auto">
                    <nav className="-mb-px flex space-x-8 px-6" aria-label="Tabs">
                        {STATUS_TABS.map((tab) => {
                            const Icon = tab.icon;
                            return (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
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
                            placeholder="Поиск по номеру, типу, клиенту..."
                        />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Номер / Тип</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Клиент</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Дедлайн</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Статус</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {isLoading ? (
                                <tr><td colSpan={4} className="px-6 py-12 text-center text-gray-500">Загрузка...</td></tr>
                            ) : filteredCertificates.length === 0 ? (
                                <tr><td colSpan={4} className="px-6 py-12 text-center text-gray-500">Сертификаты не найдены.</td></tr>
                            ) : filteredCertificates.map((cert) => (
                                <tr key={cert.id} className="hover:bg-gray-50 transition-colors cursor-pointer group">
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex flex-col">
                                            <span className="font-medium text-gray-900 group-hover:text-primary-600 transition-colors">
                                                {cert.number || 'В обработке'}
                                            </span>
                                            <span className="text-sm text-gray-500">{cert.type}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        {cert.client?.name || 'Unknown'}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                        {cert.deadline}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusStyle(cert.status)}`}>
                                            {getStatusLabel(cert.status)}
                                        </span>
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
