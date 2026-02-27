import { useAuthStore } from '../../store/auth';
import { StatCard } from '../../components/dashboard/StatCard';
import { CheckSquare, AlertTriangle, Send, FileCheck, CircleDashed } from 'lucide-react';
import { useState } from 'react';

// Mock Data Types
interface RecentItem {
    id: string;
    number: string;
    client: string;
    status: 'active' | 'completed' | 'overdue';
    date: string;
}

export function DeclarantDashboard() {
    const { user } = useAuthStore();
    const [period, setPeriod] = useState('Month');

    // Hardcoded Mock Data matching User Requirements
    const stats = {
        activeTasks: 12,
        completedTasks: 45,
        overdueTasks: 2,
        sentDeclarations: 128,
        activeCertificates: 5,
        completedCertificates: 30,
        overdueCertificates: 1,
    };

    const recentDeclarations: RecentItem[] = [
        { id: '1', number: '26001/22.12.2025/0010722', client: 'ООО РОМАШКА', status: 'completed', date: '22.12.2025' },
        { id: '2', number: '26001/21.12.2025/0010723', client: 'ИП ИВАНОВ', status: 'active', date: '21.12.2025' },
        { id: '3', number: '26001/20.12.2025/0010724', client: 'ООО ВЕКТОР', status: 'completed', date: '20.12.2025' },
        { id: '4', number: '26001/19.12.2025/0010725', client: 'ЗАО МЕЖДУНАРОДНЫЙ', status: 'overdue', date: '19.12.2025' },
    ];

    const recentCertificates: RecentItem[] = [
        { id: '1', number: 'CERT-001', client: 'ООО РОМАШКА', status: 'completed', date: '22.12.2025' },
        { id: '2', number: 'CERT-002', client: 'ООО ВЕКТОР', status: 'active', date: '21.12.2025' },
        { id: '3', number: 'CERT-003', client: 'ИП СТРОЙ', status: 'overdue', date: '19.12.2025' },
    ];

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-12">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Dashboard</h1>
                    <p className="text-gray-500 mt-1">Welcome back, {user?.fullName}. Here is what's happening today.</p>
                </div>

                {/* Period Selector */}
                <div className="inline-flex rounded-xl p-1 bg-surface-100 border border-surface-200">
                    {['Week', 'Month', 'Year'].map((p) => (
                        <button
                            key={p}
                            onClick={() => setPeriod(p)}
                            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${period === p ? 'bg-white shadow-sm text-primary-600' : 'text-gray-600 hover:text-gray-900'
                                }`}
                        >
                            {p}
                        </button>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                <StatCard title="Active Tasks" value={stats.activeTasks} icon={<CheckSquare />} colorScheme="blue" trend="up" trendValue="15%" subtitle="vs last week" />
                <StatCard title="Completed Tasks" value={stats.completedTasks} icon={<FileCheck />} colorScheme="green" trend="up" trendValue="10%" subtitle="vs last week" />
                <StatCard title="Overdue Tasks" value={stats.overdueTasks} icon={<AlertTriangle />} colorScheme="red" trend="down" trendValue="5%" subtitle="needs attention" />
                <StatCard title="Sent Declarations" value={stats.sentDeclarations} icon={<Send />} colorScheme="purple" trend="neutral" trendValue="-" subtitle="this month" />
                <StatCard title="Active Certificates" value={stats.activeCertificates} icon={<CircleDashed />} colorScheme="blue" />
                <StatCard title="Completed Certificates" value={stats.completedCertificates} icon={<FileCheck />} colorScheme="green" />
                <StatCard title="Overdue Certificates" value={stats.overdueCertificates} icon={<AlertTriangle />} colorScheme="orange" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-12">
                {/* Declarations List */}
                <div className="bg-white rounded-3xl p-6 shadow-sm border border-surface-100 glass">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-xl font-bold text-gray-900">Recent Declarations (Sent)</h2>
                        <button className="text-sm text-primary-600 hover:text-primary-700 font-medium">View all</button>
                    </div>
                    <div className="space-y-4">
                        {recentDeclarations.map((item) => (
                            <div key={item.id} className="flex items-center justify-between p-4 rounded-2xl bg-surface-50 border border-surface-100 hover:border-primary-200 transition-colors cursor-pointer group">
                                <div className="flex items-start gap-4">
                                    <div className={`p-2.5 rounded-xl ${item.status === 'completed' ? 'bg-green-100 text-green-600' :
                                            item.status === 'active' ? 'bg-blue-100 text-blue-600' :
                                                'bg-red-100 text-red-600'
                                        }`}>
                                        {item.status === 'completed' ? <FileCheck className="h-5 w-5" /> :
                                            item.status === 'active' ? <Send className="h-5 w-5" /> :
                                                <AlertTriangle className="h-5 w-5" />}
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-gray-900 group-hover:text-primary-600 transition-colors">{item.number}</h4>
                                        <span className="text-sm text-gray-500">{item.client} • {item.date}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Certificates List */}
                <div className="bg-white rounded-3xl p-6 shadow-sm border border-surface-100 glass">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-xl font-bold text-gray-900">Certificates Requests (Sent)</h2>
                        <button className="text-sm text-primary-600 hover:text-primary-700 font-medium">View all</button>
                    </div>
                    <div className="space-y-4">
                        {recentCertificates.map((item) => (
                            <div key={item.id} className="flex items-center justify-between p-4 rounded-2xl bg-surface-50 border border-surface-100 hover:border-primary-200 transition-colors cursor-pointer group">
                                <div className="flex items-start gap-4">
                                    <div className={`p-2.5 rounded-xl ${item.status === 'completed' ? 'bg-green-100 text-green-600' :
                                            item.status === 'active' ? 'bg-blue-100 text-blue-600' :
                                                'bg-red-100 text-red-600'
                                        }`}>
                                        {item.status === 'completed' ? <FileCheck className="h-5 w-5" /> :
                                            item.status === 'active' ? <CircleDashed className="h-5 w-5 animate-pulse" /> :
                                                <AlertTriangle className="h-5 w-5" />}
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-gray-900 group-hover:text-primary-600 transition-colors">{item.number}</h4>
                                        <span className="text-sm text-gray-500">{item.client} • {item.date}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
