import { useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/auth';
import type { AuthState } from '../../store/auth';
import { ShieldAlert, Send, ArrowRight, Lock } from 'lucide-react';

export function AdminLogin() {
    const navigate = useNavigate();
    const { setAuth } = useAuthStore();

    const [step, setStep] = useState<1 | 2>(1);
    const [telegramHandle, setTelegramHandle] = useState('');
    const [code, setCode] = useState('');

    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const handleRequestCode = async (e: FormEvent) => {
        e.preventDefault();
        if (!telegramHandle) return;

        setIsLoading(true);
        setError('');

        try {
            // In a real app, this would hit the API
            // await adminApi.requestLoginCode(telegramHandle);

            // Mock waiting for telegram
            await new Promise(resolve => setTimeout(resolve, 800));

            setStep(2);
        } catch (err) {
            setError('Не удалось найти администратора с таким Telegram');
        } finally {
            setIsLoading(false);
        }
    };

    const handleVerifyCode = async (e: FormEvent) => {
        e.preventDefault();
        if (code.length < 4) return;

        setIsLoading(true);
        setError('');

        try {
            // Mock verification
            await new Promise(resolve => setTimeout(resolve, 1000));

            if (code !== '0000') {
                // Mock success for any code except 0000
                setAuth(
                    {
                        id: 'admin_1',
                        email: 'admin@tribute.ru',
                        fullName: 'Супер Администратор',
                        phone: '+7 000 000 00 00',
                        role: 'admin',
                        activityType: 'declarant',
                        isBlocked: false,
                        companyId: 'system_admin'
                    },
                    'mock_admin_token'
                );
                navigate('/admin');
            } else {
                setError('Неверный код');
            }
        } catch (err) {
            setError('Ошибка проверки кода');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden">
            {/* Background Decorations */}
            <div className="absolute top-0 inset-x-0 h-64 bg-gradient-to-b from-gray-900 to-gray-50 -z-10" />
            <div className="absolute top-0 right-0 p-32 opacity-5 blur-3xl -z-10 text-white pointer-events-none">
                <ShieldAlert className="w-[800px] h-[800px]" />
            </div>

            <div className="sm:mx-auto sm:w-full sm:max-w-md animate-in fade-in slide-in-from-bottom-8 duration-700">
                <div className="flex justify-center mb-6">
                    <div className="h-16 w-16 bg-gray-900 rounded-2xl flex items-center justify-center shadow-xl border border-gray-800">
                        <ShieldAlert className="h-8 w-8 text-white" />
                    </div>
                </div>
                <h2 className="text-center text-3xl font-extrabold text-gray-900 tracking-tight">
                    Панель управления
                </h2>
                <p className="mt-2 text-center text-sm text-gray-500 font-medium">
                    Доступ только для системных администраторов
                </p>
            </div>

            <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md animate-in fade-in slide-in-from-bottom-12 duration-1000">
                <div className="bg-white py-8 px-4 shadow-xl sm:rounded-3xl sm:px-10 border border-gray-100 relative overflow-hidden">

                    {step === 1 ? (
                        <form onSubmit={handleRequestCode} className="space-y-6 relative z-10">
                            <div>
                                <label htmlFor="telegram" className="block text-sm font-medium text-gray-700">
                                    Telegram Handle (без @)
                                </label>
                                <div className="mt-1 relative rounded-xl shadow-sm">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                        <Send className="h-5 w-5 text-gray-400" />
                                    </div>
                                    <input
                                        id="telegram"
                                        type="text"
                                        required
                                        value={telegramHandle}
                                        onChange={(e) => setTelegramHandle(e.target.value.replace('@', ''))}
                                        className="block w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-gray-900 focus:border-gray-900 transition-colors sm:text-sm"
                                        placeholder="telegram_username"
                                    />
                                </div>
                            </div>

                            {error && (
                                <div className="p-3 rounded-lg bg-red-50 border border-red-100 text-sm text-red-600">
                                    {error}
                                </div>
                            )}

                            <div>
                                <button
                                    type="submit"
                                    disabled={isLoading || !telegramHandle}
                                    className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-xl shadow-sm text-sm font-medium text-white bg-gray-900 hover:bg-black focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900 disabled:opacity-50 transition-all"
                                >
                                    {isLoading ? 'Отправка...' : 'Получить код'}
                                    {!isLoading && <ArrowRight className="ml-2 h-4 w-4" />}
                                </button>
                            </div>
                        </form>
                    ) : (
                        <form onSubmit={handleVerifyCode} className="space-y-6 relative z-10 animate-in slide-in-from-right-8 duration-300">
                            <div className="text-center mb-6">
                                <div className="mx-auto h-12 w-12 bg-blue-50 text-blue-500 rounded-full flex items-center justify-center mb-4">
                                    <Send className="h-6 w-6" />
                                </div>
                                <h3 className="text-sm font-medium text-gray-900 mb-1">Код отправлен в Telegram</h3>
                                <p className="text-xs text-gray-500">
                                    Мы отправили код подтверждения боту @Tribute_Bot для <span className="font-bold text-gray-700">@{telegramHandle}</span>
                                </p>
                            </div>

                            <div>
                                <label htmlFor="code" className="block text-sm font-medium text-gray-700 text-center mb-2">
                                    Введите код
                                </label>
                                <div className="mt-1 relative rounded-xl shadow-sm">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                        <Lock className="h-5 w-5 text-gray-400" />
                                    </div>
                                    <input
                                        id="code"
                                        type="text"
                                        required
                                        autoFocus
                                        maxLength={6}
                                        value={code}
                                        onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))}
                                        className="block w-full pl-11 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-gray-900 focus:border-gray-900 transition-colors text-center text-2xl tracking-[0.5em] font-mono"
                                        placeholder="••••••"
                                    />
                                </div>
                            </div>

                            {error && (
                                <div className="p-3 rounded-lg bg-red-50 border border-red-100 text-sm text-red-600 text-center">
                                    {error}
                                </div>
                            )}

                            <div className="flex gap-3">
                                <button
                                    type="button"
                                    onClick={() => setStep(1)}
                                    disabled={isLoading}
                                    className="w-1/3 flex justify-center py-3 px-4 border border-gray-300 rounded-xl shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none transition-all"
                                >
                                    Назад
                                </button>
                                <button
                                    type="submit"
                                    disabled={isLoading || code.length < 4}
                                    className="w-2/3 flex justify-center items-center py-3 px-4 border border-transparent rounded-xl shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 transition-all"
                                >
                                    {isLoading ? 'Проверка...' : 'Войти'}
                                </button>
                            </div>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
}
