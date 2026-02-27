import { useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { clientsApi } from '../../api/clients';
import { Save, ArrowLeft, Building2, CreditCard, MapPin, Contact } from 'lucide-react';
import { Link } from 'react-router-dom';

export function ClientForm() {
    const navigate = useNavigate();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState('');

    const [formData, setFormData] = useState({
        name: '',
        shortName: '',
        inn: '',
        kpp: '',
        ogrn: '',
        legalAddress: '',
        actualAddress: '',
        directorName: '',
        contactPerson: '',
        phone: '',
        email: '',
        bankName: '',
        bik: '',
        checkingAccount: '',
        correspondentAccount: '',
        customsCode: '',
        companyId: 'comp1', // mock active firm context
    });

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError('');

        try {
            await clientsApi.create(formData);
            navigate('/clients');
        } catch (err) {
            console.error(err);
            setError('Не удалось сохранить клиента. Проверьте консоль.');
            setIsSubmitting(false);
        }
    };

    return (
        <div className="max-w-5xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <Link to="/clients" className="p-2 hover:bg-white rounded-full transition-colors">
                        <ArrowLeft className="h-6 w-6 text-gray-500" />
                    </Link>
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                            <Building2 className="h-6 w-6 text-primary-600" />
                            Добавление контрагента
                        </h1>
                    </div>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">

                {/* Основные данные */}
                <div className="bg-white rounded-3xl shadow-sm border border-surface-100 p-8 glass relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none">
                        <Building2 className="w-32 h-32" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-2 mb-6 flex items-center gap-2">
                        <Building2 className="h-5 w-5 text-primary-500" />
                        Основные реквизиты
                    </h3>
                    <div className="grid grid-cols-1 gap-y-6 gap-x-6 sm:grid-cols-2 relative z-10">
                        <div className="sm:col-span-2">
                            <label className="block text-sm font-medium text-gray-700">Полное наименование (с формой собственности) *</label>
                            <input
                                type="text"
                                required
                                value={formData.name}
                                onChange={e => setFormData({ ...formData, name: e.target.value })}
                                className="mt-1 block w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl shadow-sm focus:bg-white focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all sm:text-sm"
                                placeholder='Например: Общество с ограниченной ответственностью "РОМАШКА"'
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">ИНН *</label>
                            <input
                                type="text"
                                required
                                maxLength={12}
                                value={formData.inn}
                                onChange={e => setFormData({ ...formData, inn: e.target.value.replace(/\D/g, '') })}
                                className="mt-1 block w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl shadow-sm focus:bg-white focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all sm:text-sm font-mono"
                                placeholder="10 или 12 цифр"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">КПП</label>
                            <input
                                type="text"
                                maxLength={9}
                                value={formData.kpp}
                                onChange={e => setFormData({ ...formData, kpp: e.target.value.replace(/\D/g, '') })}
                                className="mt-1 block w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl shadow-sm focus:bg-white focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all sm:text-sm font-mono"
                                placeholder="9 цифр"
                            />
                        </div>
                        <div className="sm:col-span-2">
                            <label className="block text-sm font-medium text-gray-700">ОГРН / ОГРНИП</label>
                            <input
                                type="text"
                                maxLength={15}
                                value={formData.ogrn}
                                onChange={e => setFormData({ ...formData, ogrn: e.target.value.replace(/\D/g, '') })}
                                className="mt-1 block w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl shadow-sm focus:bg-white focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all sm:text-sm font-mono"
                            />
                        </div>
                    </div>
                </div>

                {/* Контакты и адреса */}
                <div className="bg-white rounded-3xl shadow-sm border border-surface-100 p-8 glass relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none">
                        <MapPin className="w-32 h-32" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-2 mb-6 flex items-center gap-2">
                        <Contact className="h-5 w-5 text-primary-500" />
                        Контакты и Руководство
                    </h3>
                    <div className="grid grid-cols-1 gap-y-6 gap-x-6 sm:grid-cols-2 relative z-10">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">ФИО Директора (Ген. директор)</label>
                            <input
                                type="text"
                                value={formData.directorName}
                                onChange={e => setFormData({ ...formData, directorName: e.target.value })}
                                className="mt-1 block w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl shadow-sm focus:bg-white focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all sm:text-sm"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Контактное лицо (Менеджер)</label>
                            <input
                                type="text"
                                value={formData.contactPerson}
                                onChange={e => setFormData({ ...formData, contactPerson: e.target.value })}
                                className="mt-1 block w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl shadow-sm focus:bg-white focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all sm:text-sm"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Номер телефона</label>
                            <input
                                type="tel"
                                value={formData.phone}
                                onChange={e => setFormData({ ...formData, phone: e.target.value })}
                                className="mt-1 block w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl shadow-sm focus:bg-white focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all sm:text-sm font-mono"
                                placeholder="+7 (999) 000-00-00"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Email</label>
                            <input
                                type="email"
                                value={formData.email}
                                onChange={e => setFormData({ ...formData, email: e.target.value })}
                                className="mt-1 block w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl shadow-sm focus:bg-white focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all sm:text-sm"
                            />
                        </div>
                        <div className="sm:col-span-2">
                            <label className="block text-sm font-medium text-gray-700">Юридический адрес</label>
                            <textarea
                                rows={2}
                                value={formData.legalAddress}
                                onChange={e => setFormData({ ...formData, legalAddress: e.target.value })}
                                className="mt-1 block w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl shadow-sm focus:bg-white focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all sm:text-sm"
                            />
                        </div>
                    </div>
                </div>

                {/* Банковские реквизиты */}
                <div className="bg-white rounded-3xl shadow-sm border border-surface-100 p-8 glass relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none">
                        <CreditCard className="w-32 h-32" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-2 mb-6 flex items-center gap-2">
                        <CreditCard className="h-5 w-5 text-primary-500" />
                        Банковские реквизиты
                    </h3>
                    <div className="grid grid-cols-1 gap-y-6 gap-x-6 sm:grid-cols-2 relative z-10">
                        <div className="sm:col-span-2">
                            <label className="block text-sm font-medium text-gray-700">Наименование банка</label>
                            <input
                                type="text"
                                value={formData.bankName}
                                onChange={e => setFormData({ ...formData, bankName: e.target.value })}
                                className="mt-1 block w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl shadow-sm focus:bg-white focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all sm:text-sm"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">БИК Банка</label>
                            <input
                                type="text"
                                maxLength={9}
                                value={formData.bik}
                                onChange={e => setFormData({ ...formData, bik: e.target.value.replace(/\D/g, '') })}
                                className="mt-1 block w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl shadow-sm focus:bg-white focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all sm:text-sm font-mono"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Код таможни регистрации (ВЭД)</label>
                            <input
                                type="text"
                                maxLength={8}
                                value={formData.customsCode}
                                onChange={e => setFormData({ ...formData, customsCode: e.target.value.replace(/\D/g, '') })}
                                className="mt-1 block w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl shadow-sm focus:bg-white focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all sm:text-sm font-mono"
                                placeholder="Например, 10000000"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Расчетный счет</label>
                            <input
                                type="text"
                                maxLength={20}
                                value={formData.checkingAccount}
                                onChange={e => setFormData({ ...formData, checkingAccount: e.target.value.replace(/\D/g, '') })}
                                className="mt-1 block w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl shadow-sm focus:bg-white focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all sm:text-sm font-mono"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Корреспондентский счет</label>
                            <input
                                type="text"
                                maxLength={20}
                                value={formData.correspondentAccount}
                                onChange={e => setFormData({ ...formData, correspondentAccount: e.target.value.replace(/\D/g, '') })}
                                className="mt-1 block w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl shadow-sm focus:bg-white focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all sm:text-sm font-mono"
                            />
                        </div>
                    </div>
                </div>

                {error && <p className="text-sm text-red-600 bg-red-50 p-3 rounded-lg border border-red-100">{error}</p>}

                <div className="pt-2">
                    <div className="flex justify-end gap-3 sticky bottom-4 bg-white/80 backdrop-blur p-4 rounded-2xl shadow-sm border border-gray-200">
                        <button
                            type="button"
                            onClick={() => navigate('/clients')}
                            className="bg-white py-2.5 px-6 border border-gray-300 rounded-xl shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-colors"
                        >
                            Отмена
                        </button>
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="inline-flex justify-center py-2.5 px-8 border border-transparent shadow-sm text-sm font-medium rounded-xl text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50 transition-colors"
                        >
                            {isSubmitting ? 'Сохранение...' : 'Добавить контрагента'}
                            {!isSubmitting && <Save className="ml-2 h-4 w-4" />}
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
}
