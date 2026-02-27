import { useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { declarationsApi } from '../../api/declarations';
import { Save, ArrowLeft, Upload, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';

const REGIMES = [
    'ЭК/10', 'ЭК/11', 'ЭК/12', 'ИМ/40', 'ИМ/41', 'ИМ/42', 'ИМ/51', 'ЭК/51',
    'ЭК/61', 'ИМ/61', 'ИМ/70', 'ИМ/71', 'ЭК/71', 'ИМ/72', 'ЭК/72', 'ИМ/73',
    'ЭК/73', 'ИМ/74', 'ЭК/74', 'ИМ/75', 'ЭК/75', 'ИМ/76', 'ТР/80', 'НД/40',
    'ПР/40', 'ПЕ/40', 'ВД/40', 'ВД/10', 'ВД/74'
];

const MACHINE_TYPES = [
    '10/МОРСКОЙ', '20/ЖД', '30/АВТО', '40/АВИА',
    '71/ТРУБОПРОВОД', '72/ЛЭП', '80/РЕЧНОЙ', '90/САМОХОД'
];

export function DeclarationForm() {
    const navigate = useNavigate();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState('');

    const [formData, setFormData] = useState({
        postNumber: '', // 5 digits
        submissionDate: new Date().toISOString().split('T')[0],
        declarationNumber: '', // 7 digits
        clientId: '',
        regime: '',
        machineType: '',
        machineNumbers: '',
        notes: ''
    });

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        if (formData.postNumber.length !== 5) {
            setError('Номер поста должен состоять из 5 цифр');
            return;
        }
        if (formData.declarationNumber.length !== 7) {
            setError('Номер декларации должен состоять из 7 цифр');
            return;
        }

        setIsSubmitting(true);
        setError('');

        try {
            await declarationsApi.create({
                ...formData,
                machineNumbers: formData.machineNumbers.split(',').map(n => n.trim()).filter(n => n)
            });
            navigate('/declarations');
        } catch (err) {
            console.error(err);
            setError('Failed to create declaration. Check console for details.');
            setIsSubmitting(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <Link to="/declarations" className="p-2 hover:bg-white rounded-full transition-colors">
                        <ArrowLeft className="h-6 w-6 text-gray-500" />
                    </Link>
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                            <FileText className="h-6 w-6 text-primary-600" />
                            Новая декларация
                        </h1>
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-3xl shadow-sm border border-surface-100 p-8 glass">
                <form onSubmit={handleSubmit} className="space-y-8">

                    {/* Section 1: Core Numbers */}
                    <div>
                        <h3 className="text-lg font-medium leading-6 text-gray-900 border-b border-gray-100 pb-2 mb-4">Основные данные</h3>
                        <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-3">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Номер поста (5 цифр) *</label>
                                <input
                                    type="text"
                                    required
                                    maxLength={5}
                                    value={formData.postNumber}
                                    onChange={e => setFormData({ ...formData, postNumber: e.target.value.replace(/\D/g, '') })}
                                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-xl shadow-sm focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Дата отправки *</label>
                                <input
                                    type="date"
                                    required
                                    value={formData.submissionDate}
                                    onChange={e => setFormData({ ...formData, submissionDate: e.target.value })}
                                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-xl shadow-sm focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Номер декларации (7 цифр) *</label>
                                <input
                                    type="text"
                                    required
                                    maxLength={7}
                                    value={formData.declarationNumber}
                                    onChange={e => setFormData({ ...formData, declarationNumber: e.target.value.replace(/\D/g, '') })}
                                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-xl shadow-sm focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                                />
                            </div>
                        </div>
                        {formData.postNumber && formData.declarationNumber && (
                            <p className="mt-3 text-sm text-gray-500 bg-gray-50 p-3 rounded-lg border border-dashed border-gray-200">
                                Предпросмотр: <strong className="text-gray-900">{formData.postNumber}/{formData.submissionDate.split('-').reverse().join('.')}/{formData.declarationNumber}</strong>
                            </p>
                        )}
                    </div>

                    {/* Section 2: Details */}
                    <div>
                        <h3 className="text-lg font-medium leading-6 text-gray-900 border-b border-gray-100 pb-2 mb-4">Детали</h3>
                        <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-2">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Выбор клиента *</label>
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
                                <label className="block text-sm font-medium text-gray-700">Режим декларации *</label>
                                <select
                                    required
                                    value={formData.regime}
                                    onChange={e => setFormData({ ...formData, regime: e.target.value })}
                                    className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-xl border shadow-sm"
                                >
                                    <option value="">Выберите режим...</option>
                                    {REGIMES.map(r => <option key={r} value={r}>{r}</option>)}
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700">Тип машины *</label>
                                <select
                                    required
                                    value={formData.machineType}
                                    onChange={e => setFormData({ ...formData, machineType: e.target.value })}
                                    className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-xl border shadow-sm"
                                >
                                    <option value="">Выберите тип...</option>
                                    {MACHINE_TYPES.map(m => <option key={m} value={m}>{m}</option>)}
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700">Номера машин (через запятую) *</label>
                                <input
                                    type="text"
                                    required
                                    value={formData.machineNumbers}
                                    onChange={e => setFormData({ ...formData, machineNumbers: e.target.value })}
                                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-xl shadow-sm focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                                    placeholder="А123ВВ77, В456ЕЕ77"
                                />
                            </div>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700">Примечание</label>
                        <div className="mt-1">
                            <textarea
                                rows={3}
                                value={formData.notes}
                                onChange={e => setFormData({ ...formData, notes: e.target.value })}
                                className="shadow-sm focus:ring-primary-500 focus:border-primary-500 block w-full sm:text-sm border-gray-300 rounded-xl"
                            />
                        </div>
                    </div>

                    {/* Section 3: Attachments Mock */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Прикрепить файлы</label>
                        <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-xl hover:bg-gray-50 transition-colors cursor-pointer">
                            <div className="space-y-1 text-center">
                                <Upload className="mx-auto h-12 w-12 text-gray-400" />
                                <div className="flex text-sm text-gray-600 justify-center">
                                    <span className="relative cursor-pointer bg-white rounded-md font-medium text-primary-600 hover:text-primary-500">
                                        <span>Upload a file</span>
                                    </span>
                                    <p className="pl-1">or select from Documents</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {error && <p className="text-sm text-red-600">{error}</p>}

                    <div className="pt-5 border-t border-gray-200">
                        <div className="flex justify-end gap-3">
                            <button
                                type="button"
                                onClick={() => navigate('/declarations')}
                                className="bg-white py-2.5 px-4 border border-gray-300 rounded-xl shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-colors"
                            >
                                Отмена
                            </button>
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="inline-flex justify-center py-2.5 px-6 border border-transparent shadow-sm text-sm font-medium rounded-xl text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50 transition-colors"
                            >
                                {isSubmitting ? 'Сохранение...' : 'Сохранить'}
                                {!isSubmitting && <Save className="ml-2 h-4 w-4" />}
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
}
