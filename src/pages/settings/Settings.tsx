import { useState } from 'react';
import type { FormEvent } from 'react';
import { useAuthStore } from '../../store/auth';
import { Settings as SettingsIcon, User, Lock, Send, ShieldCheck } from 'lucide-react';

export function Settings() {
    const { user } = useAuthStore();

    // Profile State
    const [profileData, setProfileData] = useState({
        fullName: user?.fullName || '',
        email: user?.email || '',
        phone: user?.phone || ''
    });
    const [isProfileSaving, setIsProfileSaving] = useState(false);

    // Password State
    const [passwordData, setPasswordData] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
    });

    // Telegram Mock State
    const [isTelegramModalOpen, setIsTelegramModalOpen] = useState(false);
    const [telegramCode, setTelegramCode] = useState('');
    const [isPasswordSaving, setIsPasswordSaving] = useState(false);

    const handleProfileSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setIsProfileSaving(true);
        try {
            await new Promise(resolve => setTimeout(resolve, 800));
            alert('Профиль успешно обновлен');
        } catch (error) {
            alert('Ошибка сохранения');
        } finally {
            setIsProfileSaving(false);
        }
    };

    const handlePasswordSubmit = (e: FormEvent) => {
        e.preventDefault();
        if (passwordData.newPassword !== passwordData.confirmPassword) {
            alert('Пароли не совпадают');
            return;
        }
        setIsTelegramModalOpen(true);
    };

    const verifyTelegramCode = async () => {
        if (!telegramCode || telegramCode.length < 4) {
            alert('Введите корректный код (например, 1234)');
            return;
        }
        setIsPasswordSaving(true);
        try {
            await new Promise(resolve => setTimeout(resolve, 1000));
            alert('Пароль успешно изменен');
            setIsTelegramModalOpen(false);
            setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
            setTelegramCode('');
        } catch (error) {
            alert('Неверный код Telegram');
        } finally {
            setIsPasswordSaving(false);
        }
    };

    return (
        <div className="space-y-6 animate-in fade-in duration-500 max-w-4xl mx-auto pb-12">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight flex items-center gap-3">
                        <SettingsIcon className="h-8 w-8 text-primary-600" />
                        Настройки
                    </h1>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                <div className="md:col-span-2 space-y-6">
                    <form onSubmit={handleProfileSubmit} className="bg-white rounded-3xl shadow-sm border border-surface-100 p-8 glass">
                        <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                            <User className="h-5 w-5 text-primary-500" />
                            Личные данные
                        </h2>

                        <div className="space-y-5">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">ФИО</label>
                                <input
                                    type="text"
                                    value={profileData.fullName}
                                    onChange={e => setProfileData({ ...profileData, fullName: e.target.value })}
                                    className="block w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-primary-500 transition-colors"
                                />
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                                    <input
                                        type="email"
                                        value={profileData.email}
                                        onChange={e => setProfileData({ ...profileData, email: e.target.value })}
                                        className="block w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-primary-500 transition-colors"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Номер телефона</label>
                                    <input
                                        type="tel"
                                        value={profileData.phone}
                                        onChange={e => setProfileData({ ...profileData, phone: e.target.value })}
                                        className="block w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-primary-500 font-mono transition-colors"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="mt-8 flex justify-end">
                            <button
                                type="submit"
                                disabled={isProfileSaving}
                                className="inline-flex items-center px-6 py-2.5 border border-transparent shadow-sm text-sm font-medium rounded-xl text-white bg-primary-600 hover:bg-primary-700 focus:ring-2 focus:ring-primary-500 disabled:opacity-50 transition-colors"
                            >
                                {isProfileSaving ? 'Сохранение...' : 'Сохранить изменения'}
                            </button>
                        </div>
                    </form>

                    <form onSubmit={handlePasswordSubmit} className="bg-white rounded-3xl shadow-sm border border-surface-100 p-8 glass">
                        <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                            <Lock className="h-5 w-5 text-primary-500" />
                            Безопасность
                        </h2>

                        <div className="space-y-5 max-w-md">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Текущий пароль</label>
                                <input
                                    type="password"
                                    required
                                    value={passwordData.currentPassword}
                                    onChange={e => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                                    className="block w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-primary-500 transition-colors"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Новый пароль</label>
                                <input
                                    type="password"
                                    required
                                    minLength={8}
                                    value={passwordData.newPassword}
                                    onChange={e => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                                    className="block w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-primary-500 transition-colors"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Повторите новый пароль</label>
                                <input
                                    type="password"
                                    required
                                    minLength={8}
                                    value={passwordData.confirmPassword}
                                    onChange={e => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                                    className="block w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-primary-500 transition-colors"
                                />
                            </div>
                        </div>

                        <div className="mt-8 flex justify-start">
                            <button
                                type="submit"
                                className="inline-flex items-center px-6 py-2.5 border border-gray-300 shadow-sm text-sm font-medium rounded-xl text-gray-700 bg-white hover:bg-gray-50 focus:ring-2 focus:ring-primary-500 transition-colors"
                            >
                                <ShieldCheck className="mr-2 h-4 w-4" />
                                Изменить пароль
                            </button>
                        </div>
                    </form>
                </div>

                <div className="md:col-span-1 space-y-6">
                    <div className="bg-gradient-to-br from-primary-600 to-primary-800 rounded-3xl shadow-md p-6 text-white">
                        <h3 className="font-bold text-lg mb-2">Защита аккаунта</h3>
                        <p className="text-primary-100 text-sm mb-4 leading-relaxed">
                            Ваш аккаунт защищен двухфакторной аутентификацией через Telegram бота. Любые критические изменения требуют подтверждения кодом.
                        </p>
                        <div className="flex items-center gap-2 text-sm font-medium bg-white/20 py-2 px-3 rounded-xl border border-white/10 w-fit">
                            <Send className="h-4 w-4" />
                            @Tribute_Bot
                        </div>
                    </div>
                </div>
            </div>

            {isTelegramModalOpen && (
                <div className="fixed inset-0 bg-gray-900/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-3xl shadow-xl max-w-sm w-full p-6 animate-in zoom-in-95 duration-200">
                        <div className="text-center mb-6">
                            <div className="mx-auto h-12 w-12 bg-blue-50 text-blue-500 rounded-full flex items-center justify-center mb-4">
                                <Send className="h-6 w-6" />
                            </div>
                            <h3 className="text-lg font-bold text-gray-900 mb-2">Подтверждение Telegram</h3>
                            <p className="text-sm text-gray-500">
                                Мы отправили код подтверждения в нашего Telegram бота. Введите его для смены пароля.
                            </p>
                        </div>

                        <div className="mb-6">
                            <input
                                type="text"
                                placeholder="Код из Telegram"
                                value={telegramCode}
                                onChange={(e) => setTelegramCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                                className="block w-full text-center text-2xl tracking-widest px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors font-mono"
                            />
                        </div>

                        <div className="flex flex-col gap-3">
                            <button
                                onClick={verifyTelegramCode}
                                disabled={isPasswordSaving || telegramCode.length < 4}
                                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 transition-colors"
                            >
                                {isPasswordSaving ? 'Проверка...' : 'Подтвердить код'}
                            </button>
                            <button
                                onClick={() => {
                                    setIsTelegramModalOpen(false);
                                    setTelegramCode('');
                                }}
                                disabled={isPasswordSaving}
                                className="w-full flex justify-center py-3 px-4 border border-gray-300 rounded-xl shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 transition-colors"
                            >
                                Отмена
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
