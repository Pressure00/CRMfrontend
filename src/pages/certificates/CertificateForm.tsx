import { useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { certificatesApi } from '../../api/certificates';
import { Save, ArrowLeft, Upload, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

const CERT_TYPES = [
    'Сертификат соответствия (ТР ТС)',
    'Декларация о соответствии (ТР ТС)',
    'Отказное письмо',
    'СГР (Свидетельство о гос. регистрации)',
    'Сертификат происхождения (СТ-1, форма А)',
    'ПОЖ Сертификат',
    'Другое'
];

export function CertificateForm() {
    const navigate = useNavigate();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState('');

    const [formData, setFormData] = useState({
        certificationCompanyId: '',
        type: '',
        deadline: '',
        clientId: '',
        notes: ''
    });

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError('');

        try {
            await certificatesApi.create(formData);
            navigate('/certificates');
        } catch (err) {
            console.error(err);
            setError('Не удалось создать запрос. Проверьте консоль.');
            setIsSubmitting(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <Link to="/certificates" className="p-2 hover:bg-white rounded-full transition-colors">
                        <ArrowLeft className="h-6 w-6 text-gray-500" />
                    </Link>
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                            <ShieldCheck className="h-6 w-6 text-primary-600" />
                            Новый запрос на сертификацию
                        </h1>
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-3xl shadow-sm border border-surface-100 p-8 glass">
                <form onSubmit={handleSubmit} className="space-y-8">

                    <div>
                        <h3 className="text-lg font-medium leading-6 text-gray-900 border-b border-gray-100 pb-2 mb-4">Основные данные</h3>
                        <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-2">

                            <div>
                                <label className="block text-sm font-medium text-gray-700">Орган по сертификации (Партнер) *</label>
                                <select
                                    required
                                    value={formData.certificationCompanyId}
                                    onChange={e => setFormData({ ...formData, certificationCompanyId: e.target.value })}
                                    className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-xl border shadow-sm"
                                >
                                    <option value="">Выберите партнера...</option>
                                    <option value="cert1">ООО "СЕРТ-ЦЕНТР"</option>
                                    <option value="cert2">АО "ГЛАВСЕРТ"</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700">Тип документа *</label>
                                <select
                                    required
                                    value={formData.type}
                                    onChange={e => setFormData({ ...formData, type: e.target.value })}
                                    className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-xl border shadow-sm"
                                >
                                    <option value="">Выберите тип...</option>
                                    {CERT_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700">Клиент *</label>
                                <select
                                    required
                                    value={formData.clientId}
                                    onChange={e => setFormData({ ...formData, clientId: e.target.value })}
                                    className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-xl border shadow-sm"
                                >
                                    <option value="">Выберите клиента...</option>
                                    <option value="c1">ООО РОМАШКА</option>
                                    <option value="c2">ЗАО ВЕКТОР</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700">Желаемый срок (Дедлайн) *</label>
                                <input
                                    type="date"
                                    required
                                    value={formData.deadline}
                                    onChange={e => setFormData({ ...formData, deadline: e.target.value })}
                                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-xl shadow-sm focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                                />
                            </div>

                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700">Дополнительная информация (Примечание)</label>
                        <div className="mt-1">
                            <textarea
                                rows={4}
                                value={formData.notes}
                                onChange={e => setFormData({ ...formData, notes: e.target.value })}
                                className="shadow-sm focus:ring-primary-500 focus:border-primary-500 block w-full sm:text-sm border-gray-300 rounded-xl"
                                placeholder="Опишите детали продукции, ТН ВЭД коды, спецификации..."
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700">Связанные декларации</label>
                        <div className="mt-2 text-sm text-gray-500 bg-gray-50 p-4 rounded-xl border border-gray-200">
                            <button type="button" className="text-primary-600 font-medium hover:underline">
                                + Выбрать отправленные декларации
                            </button>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700">Прикрепить документы (Инвойс, Пакинг, Контракт)</label>
                        <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-xl hover:bg-gray-50 transition-colors cursor-pointer">
                            <div className="space-y-1 text-center">
                                <Upload className="mx-auto h-12 w-12 text-gray-400" />
                                <div className="flex text-sm text-gray-600 justify-center">
                                    <span className="relative cursor-pointer bg-white rounded-md font-medium text-primary-600 hover:text-primary-500">
                                        <span>Загрузить файлы</span>
                                    </span>
                                </div>
                                <p className="text-xs text-gray-500">PDF, DOCX, XLSX до 10MB</p>
                            </div>
                        </div>
                    </div>

                    {error && <p className="text-sm text-red-600">{error}</p>}

                    <div className="pt-5 border-t border-gray-200">
                        <div className="flex justify-end gap-3">
                            <button
                                type="button"
                                onClick={() => navigate('/certificates')}
                                className="bg-white py-2.5 px-4 border border-gray-300 rounded-xl shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-colors"
                            >
                                Отмена
                            </button>
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="inline-flex justify-center py-2.5 px-6 border border-transparent shadow-sm text-sm font-medium rounded-xl text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50 transition-colors"
                            >
                                {isSubmitting ? 'Отправка...' : 'Отправить запрос'}
                                {!isSubmitting && <Save className="ml-2 h-4 w-4" />}
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
}
