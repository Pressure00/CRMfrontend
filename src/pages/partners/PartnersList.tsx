import { useState, useEffect } from 'react';
import { partnersApi } from '../../api/partners';
import type { PartnerCompany, PartnershipRequest } from '../../api/partners';
import {
    Briefcase,
    Search,
    Link as LinkIcon,
    CheckCircle2,
    XCircle,
    AlertCircle,
    Building2,
    ShieldCheck,
    FileText
} from 'lucide-react';

export function PartnersList() {
    const [activeTab, setActiveTab] = useState<'partners' | 'incoming' | 'outgoing' | 'search'>('partners');

    // Data states
    const [partners, setPartners] = useState<PartnerCompany[]>([]);
    const [incomingRequests, setIncomingRequests] = useState<PartnershipRequest[]>([]);
    const [outgoingRequests, setOutgoingRequests] = useState<PartnershipRequest[]>([]);

    // Search states
    const [searchInn, setSearchInn] = useState('');
    const [searchResults, setSearchResults] = useState<PartnerCompany[]>([]);
    const [isSearching, setIsSearching] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    const loadData = async () => {
        setIsLoading(true);
        try {
            // Check if mock is needed if API fails
            const partnerData = await partnersApi.getActivePartners().catch(() => [
                { id: 'p1', name: 'ООО "СЕРТ-ЦЕНТР"', inn: '7770001112', activityType: 'certification', directorName: 'Иванов И.И.', phone: '8-800-000' } as PartnerCompany
            ]);
            setPartners(partnerData);

            const inReq = await partnersApi.getRequests('incoming').catch(() => [
                { id: 'req1', senderCompany: { id: 'p2', name: 'ЗАО "ДЕКЛАРАНТ"', inn: '111', activityType: 'declarant' }, status: 'pending', requestedAt: new Date().toISOString() } as PartnershipRequest
            ]);
            setIncomingRequests(inReq);

            const outReq = await partnersApi.getRequests('outgoing').catch(() => []);
            setOutgoingRequests(outReq);

        } catch (error) {
            console.error('Failed to load partner data', error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    const handleSearch = async () => {
        if (!searchInn) return;
        setIsSearching(true);
        try {
            const results = await partnersApi.searchCompanies(searchInn);
            setSearchResults(results);
        } catch (error) {
            console.error(error);
            // Mock result
            setSearchResults([
                { id: 'new_p', name: 'ООО "НОВЫЙ ПАРТНЕР"', inn: searchInn, activityType: 'certification' }
            ]);
        } finally {
            setIsSearching(false);
        }
    };

    const handleSendRequest = async (companyId: string) => {
        try {
            await partnersApi.sendRequest(companyId);
            alert('Запрос отправлен');
            loadData();
        } catch (error) {
            console.error(error);
        }
    };

    const handleUpdateRequest = async (requestId: string, status: 'active' | 'rejected' | 'blocked') => {
        try {
            await partnersApi.updateRequestStatus(requestId, status);
            loadData();
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight flex items-center gap-3">
                        <Briefcase className="h-8 w-8 text-primary-600" />
                        Партнеры
                    </h1>
                    <p className="text-gray-500 mt-1">Органы сертификации и декларанты, с которыми вы работаете.</p>
                </div>
            </div>

            <div className="bg-white rounded-3xl shadow-sm border border-surface-100 glass overflow-hidden flex flex-col min-h-[500px]">

                {/* Tabs */}
                <div className="border-b border-gray-200 overflow-x-auto bg-gray-50/50">
                    <nav className="-mb-px flex space-x-6 px-6" aria-label="Tabs">
                        <button
                            onClick={() => setActiveTab('partners')}
                            className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center gap-2 transition-colors ${activeTab === 'partners' ? 'border-primary-500 text-primary-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
                        >
                            Мои партнеры ({partners.length})
                        </button>
                        <button
                            onClick={() => setActiveTab('incoming')}
                            className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center gap-2 transition-colors ${activeTab === 'incoming' ? 'border-primary-500 text-primary-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
                        >
                            Входящие запросы
                            {incomingRequests.length > 0 && (
                                <span className="bg-red-100 text-red-600 py-0.5 px-2 rounded-full text-xs">{incomingRequests.length}</span>
                            )}
                        </button>
                        <button
                            onClick={() => setActiveTab('outgoing')}
                            className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center gap-2 transition-colors ${activeTab === 'outgoing' ? 'border-primary-500 text-primary-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
                        >
                            Отправленные ({outgoingRequests.length})
                        </button>
                        <button
                            onClick={() => setActiveTab('search')}
                            className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center gap-2 transition-colors ${activeTab === 'search' ? 'border-primary-500 text-primary-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
                        >
                            <Search className="h-4 w-4" />
                            Найти партнера
                        </button>
                    </nav>
                </div>

                <div className="flex-1 overflow-y-auto p-6 bg-gray-50/30">
                    {isLoading ? (
                        <div className="flex justify-center items-center h-full text-gray-500">Загрузка...</div>
                    ) : (
                        <>
                            {/* PARTNERS TAB */}
                            {activeTab === 'partners' && (
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {partners.length === 0 ? (
                                        <div className="col-span-full py-12 text-center text-gray-500">
                                            У вас пока нет активных партнеров. Перейдите на вкладку "Найти партнера" для поиска.
                                        </div>
                                    ) : partners.map(partner => (
                                        <div key={partner.id} className="bg-white border border-gray-200 rounded-2xl p-5 hover:shadow-lg transition-all flex flex-col h-full">
                                            <div className="flex items-center gap-3 mb-4">
                                                <div className="h-10 w-10 rounded-xl bg-primary-50 flex items-center justify-center text-primary-600">
                                                    {partner.activityType === 'certification' ? <ShieldCheck className="h-5 w-5" /> : <FileText className="h-5 w-5" />}
                                                </div>
                                                <div>
                                                    <h3 className="font-bold text-gray-900">{partner.name}</h3>
                                                    <p className="text-xs text-gray-500 line-clamp-1">{partner.activityType === 'certification' ? 'Орган по сертификации' : 'Декларант'}</p>
                                                </div>
                                            </div>
                                            <p className="text-sm font-medium text-gray-500 mb-4 bg-gray-50 inline-block px-2 py-1 rounded-md self-start">
                                                ИНН: {partner.inn}
                                            </p>
                                            <div className="mt-auto flex justify-end">
                                                <button
                                                    onClick={() => partnersApi.removePartner(partner.id).then(loadData)}
                                                    className="text-red-500 hover:text-red-700 text-sm font-medium transition-colors"
                                                >
                                                    Удалить
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {/* INCOMING TAB */}
                            {activeTab === 'incoming' && (
                                <div className="space-y-4">
                                    {incomingRequests.length === 0 ? (
                                        <div className="py-12 text-center text-gray-500">Нет новых входящих запросов.</div>
                                    ) : incomingRequests.map(req => (
                                        <div key={req.id} className="bg-white border border-gray-200 rounded-2xl p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                                            <div className="flex items-center gap-4">
                                                <Building2 className="h-10 w-10 text-gray-400" />
                                                <div>
                                                    <h3 className="font-bold text-gray-900">{req.senderCompany.name}</h3>
                                                    <p className="text-sm text-gray-500">ИНН: {req.senderCompany.inn} • {req.senderCompany.activityType}</p>
                                                    <p className="text-xs text-gray-400 mt-1">Отправлено: {new Date(req.requestedAt).toLocaleDateString()}</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-2 w-full sm:w-auto">
                                                <button
                                                    onClick={() => handleUpdateRequest(req.id, 'active')}
                                                    className="flex-1 sm:flex-none flex items-center justify-center px-4 py-2 bg-green-50 text-green-700 hover:bg-green-100 rounded-xl font-medium transition-colors text-sm"
                                                >
                                                    <CheckCircle2 className="h-4 w-4 mr-2" />
                                                    Принять
                                                </button>
                                                <button
                                                    onClick={() => handleUpdateRequest(req.id, 'rejected')}
                                                    className="flex-1 sm:flex-none flex items-center justify-center px-4 py-2 bg-red-50 text-red-700 hover:bg-red-100 rounded-xl font-medium transition-colors text-sm"
                                                >
                                                    <XCircle className="h-4 w-4 mr-2" />
                                                    Отклонить
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {/* OUTGOING TAB */}
                            {activeTab === 'outgoing' && (
                                <div className="space-y-4">
                                    {outgoingRequests.length === 0 ? (
                                        <div className="py-12 text-center text-gray-500">У вас нет активных отправленных запросов.</div>
                                    ) : outgoingRequests.map(req => (
                                        <div key={req.id} className="bg-white border border-gray-200 rounded-2xl p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                                            <div className="flex items-center gap-4">
                                                <Building2 className="h-10 w-10 text-gray-400" />
                                                <div>
                                                    <h3 className="font-bold text-gray-900">{req.receiverCompany.name}</h3>
                                                    <p className="text-sm text-gray-500">ИНН: {req.receiverCompany.inn}</p>
                                                </div>
                                            </div>
                                            <div>
                                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                                                    <AlertCircle className="h-3 w-3 mr-1" />
                                                    Ожидает подтверждения
                                                </span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {/* SEARCH TAB */}
                            {activeTab === 'search' && (
                                <div className="max-w-2xl mx-auto mt-4">
                                    <h2 className="text-xl font-bold text-gray-900 mb-4 items-center flex gap-2">
                                        <LinkIcon className="h-5 w-5 text-primary-500" />
                                        Поиск компаний для сотрудничества
                                    </h2>
                                    <div className="flex gap-3 mb-8">
                                        <input
                                            type="text"
                                            value={searchInn}
                                            onChange={(e) => setSearchInn(e.target.value.replace(/\D/g, ''))}
                                            placeholder="Введите ИНН организации (10 или 12 цифр)"
                                            className="block w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-primary-500 focus:border-primary-500 sm:text-sm shadow-sm"
                                        />
                                        <button
                                            onClick={handleSearch}
                                            disabled={!searchInn || isSearching}
                                            className="px-6 py-3 bg-primary-600 text-white rounded-xl font-medium hover:bg-primary-700 disabled:opacity-50 transition-colors whitespace-nowrap"
                                        >
                                            {isSearching ? 'Поиск...' : 'Найти'}
                                        </button>
                                    </div>

                                    <div className="space-y-4">
                                        {searchResults.map(result => (
                                            <div key={result.id} className="bg-white border border-gray-200 rounded-2xl p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shadow-sm hover:border-primary-200 transition-colors">
                                                <div>
                                                    <h3 className="font-bold text-lg text-gray-900">{result.name}</h3>
                                                    <p className="text-gray-500 mt-1">ИНН: {result.inn}</p>
                                                    <span className="inline-flex items-center mt-3 px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-50 text-primary-700 border border-primary-100">
                                                        {result.activityType === 'certification' ? 'Орган по сертификации' : 'Декларант'}
                                                    </span>
                                                </div>
                                                <button
                                                    onClick={() => handleSendRequest(result.id)}
                                                    className="px-5 py-2.5 bg-gray-900 text-white rounded-xl font-medium hover:bg-gray-800 transition-colors shadow-sm w-full sm:w-auto whitespace-nowrap"
                                                >
                                                    Отправить запрос
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}
