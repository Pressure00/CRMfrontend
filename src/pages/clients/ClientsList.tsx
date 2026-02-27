import { useState, useEffect } from 'react';
import { clientsApi } from '../../api/clients';
import type { Client } from '../../api/clients';
import { Plus, Search, Users, ExternalLink, Phone, Mail, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

export function ClientsList() {
    const [clients, setClients] = useState<Client[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        clientsApi.getAll()
            .then(data => {
                setClients(data);
                setIsLoading(false);
            })
            .catch(error => {
                console.error("Failed to load clients", error);
                // Mock fallback
                setClients([
                    {
                        id: 'c1',
                        name: 'ООО "РОМАШКА"',
                        inn: '7712345678',
                        kpp: '771201001',
                        directorName: 'Иванов Иван Иванович',
                        phone: '+7 (999) 123-45-67',
                        email: 'info@romashka.ru',
                        legalAddress: 'г. Москва, ул. Ленина, д. 1',
                        companyId: 'comp1',
                        createdAt: new Date().toISOString(),
                        updatedAt: new Date().toISOString()
                    },
                    {
                        id: 'c2',
                        name: 'АО "ВЕКТОР ПЛЮС"',
                        inn: '7798765432',
                        directorName: 'Петров Петр Петрович',
                        phone: '+7 (900) 987-65-43',
                        companyId: 'comp1',
                        createdAt: new Date().toISOString(),
                        updatedAt: new Date().toISOString()
                    },
                    {
                        id: 'c3',
                        name: 'ИП Смирнов А.А.',
                        inn: '501234567890',
                        phone: '+7 (916) 111-22-33',
                        email: 'smirnov@mail.ru',
                        companyId: 'comp1',
                        createdAt: new Date().toISOString(),
                        updatedAt: new Date().toISOString()
                    }
                ]);
                setIsLoading(false);
            });
    }, []);

    const filteredClients = clients.filter(c =>
        (c.name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
        (c.inn || '').includes(searchTerm) ||
        (c.directorName || '').toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight flex items-center gap-3">
                        <Users className="h-8 w-8 text-primary-600" />
                        Клиенты и Контрагенты
                    </h1>
                    <p className="text-gray-500 mt-1">Единая база всех ваших заказчиков.</p>
                </div>
                <Link
                    to="/clients/new"
                    className="flex items-center px-4 py-2 border border-transparent rounded-xl shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 transition-colors"
                >
                    <Plus className="h-4 w-4 mr-2" />
                    Добавить клиента
                </Link>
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
                            placeholder="Поиск по названию, ИНН или директору..."
                        />
                    </div>
                </div>

                {/* Clients Grid */}
                <div className="flex-1 overflow-y-auto p-6 bg-gray-50/30">
                    {isLoading ? (
                        <div className="h-full flex items-center justify-center text-gray-500">Загрузка...</div>
                    ) : filteredClients.length === 0 ? (
                        <div className="h-full flex flex-col items-center justify-center text-gray-500 space-y-4 py-12">
                            <Users className="h-16 w-16 text-gray-300" />
                            <p>Клиентов не найдено</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                            {filteredClients.map(client => (
                                <div
                                    key={client.id}
                                    className="group bg-white border border-gray-200 rounded-2xl p-5 hover:shadow-lg hover:border-primary-200 transition-all flex flex-col h-full"
                                >
                                    <div className="flex justify-between items-start mb-4">
                                        <div className="h-10 w-10 rounded-xl bg-primary-50 flex items-center justify-center text-primary-600 font-bold text-lg border border-primary-100 shrink-0">
                                            {client.name.replace(/["ОООИПАОЗАО]/g, '').trim().charAt(0).toUpperCase()}
                                        </div>
                                        <button className="text-gray-400 hover:text-primary-600 p-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <ExternalLink className="h-4 w-4" />
                                        </button>
                                    </div>

                                    <h3 className="text-lg font-bold text-gray-900 group-hover:text-primary-600 transition-colors line-clamp-2 mb-1">
                                        {client.name}
                                    </h3>

                                    <p className="text-sm font-medium text-gray-500 mb-4 bg-gray-50 inline-block px-2 py-1 rounded-md">
                                        ИНН: {client.inn}
                                    </p>

                                    <div className="space-y-2 mt-auto text-sm text-gray-600 border-t border-gray-100 pt-4">
                                        {client.phone && (
                                            <div className="flex items-center gap-2">
                                                <Phone className="h-4 w-4 text-gray-400 shrink-0" />
                                                <span className="truncate">{client.phone}</span>
                                            </div>
                                        )}
                                        {client.email && (
                                            <div className="flex items-center gap-2">
                                                <Mail className="h-4 w-4 text-gray-400 shrink-0" />
                                                <span className="truncate">{client.email}</span>
                                            </div>
                                        )}
                                        {client.directorName && (
                                            <div className="flex items-center gap-2">
                                                <Users className="h-4 w-4 text-gray-400 shrink-0" />
                                                <span className="truncate">{client.directorName}</span>
                                            </div>
                                        )}
                                        {client.legalAddress && (
                                            <div className="flex items-start gap-2">
                                                <MapPin className="h-4 w-4 text-gray-400 shrink-0 mt-0.5" />
                                                <span className="line-clamp-2 text-xs">{client.legalAddress}</span>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
