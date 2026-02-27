import { useState, useEffect } from 'react';
import { partnersApi } from '../../api/partners';
import { BellRing, CheckCircle2, XCircle, Building2, UserPlus, Info } from 'lucide-react';

type SystemRequest = {
    id: string;
    type: 'partnership' | 'employee_join' | 'system_alert';
    title: string;
    description: string;
    createdAt: string;
    status: 'pending' | 'resolved';
    meta?: any;
};

export function RequestsList() {
    const [requests, setRequests] = useState<SystemRequest[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    const loadRequests = async () => {
        setIsLoading(true);
        try {
            // Fetch partnership requests
            const partnerReqs = await partnersApi.getRequests('incoming').catch(() => []);

            // Map them to a unified format
            const mappedPartnerReqs: SystemRequest[] = partnerReqs.filter(r => r.status === 'pending').map(r => ({
                id: `p_${r.id}`,
                type: 'partnership',
                title: 'Новый запрос на партнерство',
                description: `Компания ${r.senderCompany.name} (ИНН: ${r.senderCompany.inn}) предлагает сотрудничество.`,
                createdAt: r.requestedAt,
                status: 'pending',
                meta: { requestId: r.id }
            }));

            // Mock some other system requests like employee join requests
            const mockSystemReqs: SystemRequest[] = [
                {
                    id: 'e_1',
                    type: 'employee_join',
                    title: 'Запрос на присоединение к компании',
                    description: 'Пользователь Сидоров А.А. (sidorov@mail.ru) запрашивает доступ к вашей компании.',
                    createdAt: new Date().toISOString(),
                    status: 'pending'
                }
            ];

            setRequests([...mappedPartnerReqs, ...mockSystemReqs].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
        } catch (error) {
            console.error('Failed to load requests', error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        loadRequests();
    }, []);

    const handleAction = async (request: SystemRequest, action: 'accept' | 'reject') => {
        if (request.type === 'partnership') {
            try {
                await partnersApi.updateRequestStatus(request.meta.requestId, action === 'accept' ? 'active' : 'rejected');
                loadRequests();
            } catch (error) {
                console.error(error);
                alert('Ошибка обработки запроса');
            }
        } else {
            // Mock handler for other types
            setRequests(prev => prev.filter(r => r.id !== request.id));
        }
    };

    const getIcon = (type: string) => {
        switch (type) {
            case 'partnership': return <Building2 className="h-6 w-6 text-primary-600" />;
            case 'employee_join': return <UserPlus className="h-6 w-6 text-blue-600" />;
            default: return <Info className="h-6 w-6 text-gray-500" />;
        }
    };

    return (
        <div className="space-y-6 animate-in fade-in duration-500 max-w-5xl mx-auto">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight flex items-center gap-3">
                        <BellRing className="h-8 w-8 text-primary-600 cursor-pointer animate-wiggle" />
                        Центр уведомлений
                    </h1>
                    <p className="text-gray-500 mt-1">Входящие запросы и системные оповещения, требующие вашего внимания.</p>
                </div>
            </div>

            <div className="bg-white rounded-3xl shadow-sm border border-surface-100 glass overflow-hidden min-h-[400px]">
                {isLoading ? (
                    <div className="flex justify-center items-center h-64 text-gray-500">Загрузка уведомлений...</div>
                ) : requests.length === 0 ? (
                    <div className="flex flex-col justify-center items-center h-64 text-gray-400 space-y-4">
                        <div className="p-4 bg-gray-50 rounded-full">
                            <CheckCircle2 className="h-12 w-12 text-gray-300" />
                        </div>
                        <p>Нет новых запросов или уведомлений</p>
                    </div>
                ) : (
                    <div className="divide-y divide-gray-100">
                        {requests.map(request => (
                            <div key={request.id} className="p-6 hover:bg-gray-50/50 transition-colors flex flex-col sm:flex-row gap-6 relative group">
                                <div className="flex-shrink-0">
                                    <div className="h-12 w-12 rounded-2xl bg-white border border-gray-100 shadow-sm flex items-center justify-center">
                                        {getIcon(request.type)}
                                    </div>
                                </div>

                                <div className="flex-1">
                                    <div className="flex justify-between items-start mb-1">
                                        <h3 className="text-lg font-bold text-gray-900">{request.title}</h3>
                                        <span className="text-xs text-gray-400 font-medium bg-gray-100 px-2 py-1 rounded-md">
                                            {new Date(request.createdAt).toLocaleDateString()}
                                        </span>
                                    </div>
                                    <p className="text-gray-600 text-sm mb-4 leading-relaxed">{request.description}</p>

                                    {request.status === 'pending' && (
                                        <div className="flex gap-3">
                                            <button
                                                onClick={() => handleAction(request, 'accept')}
                                                className="inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-xl text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-colors shadow-sm"
                                            >
                                                <CheckCircle2 className="h-4 w-4 mr-2" />
                                                Одобрить запрос
                                            </button>
                                            <button
                                                onClick={() => handleAction(request, 'reject')}
                                                className="inline-flex items-center justify-center px-4 py-2 border border-gray-200 text-sm font-medium rounded-xl text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-colors shadow-sm"
                                            >
                                                <XCircle className="h-4 w-4 mr-2" />
                                                Отклонить
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
