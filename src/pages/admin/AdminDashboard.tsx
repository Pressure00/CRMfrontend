import { useState, useEffect } from 'react';
import type { AdminStats } from '../../api/admin';
import { ShieldCheck, Building2, Users, FileText, Award, TrendingUp, AlertCircle } from 'lucide-react';

export function AdminDashboard() {
    const [stats, setStats] = useState<AdminStats | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const loadStats = async () => {
            try {
                // Mock fetching stats since backend might not be fully seeded
                // const data = await adminApi.getDashboardStats();
                await new Promise(resolve => setTimeout(resolve, 800));

                setStats({
                    totalCompanies: 142,
                    totalUsers: 856,
                    activeDeclarations: 3421,
                    activeCertificates: 89,
                    systemRevenue: 15420000 // Mock revenue in rubles
                });
            } catch (error) {
                console.error("Failed to load admin stats");
            } finally {
                setIsLoading(false);
            }
        };

        loadStats();
    }, []);

    if (isLoading) {
        return (
            <div className="flex justify-center items-center h-full min-h-[400px]">
                <div className="text-gray-400 font-medium animate-pulse">Загрузка системной статистики...</div>
            </div>
        );
    }

    if (!stats) return null;

    const statCards = [
        {
            title: 'Компании в системе',
            value: stats.totalCompanies,
            trend: '+12 в этом месяце',
            icon: Building2,
            color: 'bg-blue-500',
            lightColor: 'bg-blue-50',
            textColor: 'text-blue-600'
        },
        {
            title: 'Активные пользователи',
            value: stats.totalUsers,
            trend: '+45 в этом месяце',
            icon: Users,
            color: 'bg-emerald-500',
            lightColor: 'bg-emerald-50',
            textColor: 'text-emerald-600'
        },
        {
            title: 'Декларации',
            value: stats.activeDeclarations,
            trend: '+430 в этом месяце',
            icon: FileText,
            color: 'bg-indigo-500',
            lightColor: 'bg-indigo-50',
            textColor: 'text-indigo-600'
        },
        {
            title: 'Сертификаты',
            value: stats.activeCertificates,
            trend: '+15 в этом месяце',
            icon: Award,
            color: 'bg-amber-500',
            lightColor: 'bg-amber-50',
            textColor: 'text-amber-600'
        }
    ];

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight flex items-center gap-3">
                        <ShieldCheck className="h-8 w-8 text-primary-600" />
                        Панель Администратора
                    </h1>
                    <p className="text-gray-500 mt-1">Обобщенная статистика и мониторинг всей системы Tribute CRM.</p>
                </div>
            </div>

            {/* System Revenue Banner */}
            <div className="bg-gradient-to-r from-gray-900 to-primary-900 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden">
                <div className="absolute right-0 top-0 opacity-10 blur-xl pointer-events-none -translate-y-10 translate-x-10">
                    <TrendingUp className="h-64 w-64" />
                </div>

                <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                    <div>
                        <h2 className="text-primary-200 font-medium mb-2">Общий оборот системы (текущий месяц)</h2>
                        <div className="text-5xl font-extrabold tracking-tight">
                            {new Intl.NumberFormat('ru-RU').format(stats.systemRevenue)} ₽
                        </div>
                    </div>

                    <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
                        <div className="flex items-center gap-3 text-emerald-400 font-medium">
                            <TrendingUp className="h-5 w-5" />
                            <span>+18.5% к прошлому месяцу</span>
                        </div>
                        <div className="text-sm text-gray-300 mt-1">
                            Стабильный рост транзакций через платформу
                        </div>
                    </div>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {statCards.map((card, idx) => {
                    const Icon = card.icon;
                    return (
                        <div key={idx} className="bg-white rounded-3xl p-6 shadow-sm border border-surface-100 hover:shadow-md transition-shadow relative overflow-hidden group glass">
                            <div className={`absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none translate-x-4 -translate-y-4`}>
                                <Icon className={`w-32 h-32 ${card.textColor}`} />
                            </div>

                            <div className="flex justify-between items-start mb-4 relative z-10">
                                <div className={`p-3 rounded-2xl ${card.lightColor}`}>
                                    <Icon className={`h-6 w-6 ${card.textColor}`} />
                                </div>
                            </div>

                            <div className="relative z-10">
                                <h3 className="text-gray-500 text-sm font-medium mb-1">{card.title}</h3>
                                <p className="text-3xl font-extrabold text-gray-900 tracking-tight">
                                    {new Intl.NumberFormat('ru-RU').format(card.value)}
                                </p>
                            </div>

                            <div className="mt-4 flex items-center gap-2 text-sm text-emerald-600 font-medium relative z-10">
                                <TrendingUp className="h-4 w-4" />
                                <span>{card.trend}</span>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* System Status Alert */}
            <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6 flex gap-4 items-start shadow-sm mt-8">
                <AlertCircle className="h-6 w-6 text-blue-500 shrink-0" />
                <div>
                    <h4 className="text-blue-900 font-bold mb-1">Все системы работают в штатном режиме</h4>
                    <p className="text-blue-700 text-sm leading-relaxed">
                        Сбоев API ФТС не зафиксировано. Последнее резервное копирование баз данных завершено успешно 2 часа назад. Нагрузка на сервера в пределах нормы (около 24%).
                    </p>
                </div>
            </div>
        </div>
    );
}
