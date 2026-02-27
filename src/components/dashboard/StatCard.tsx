import type { ReactNode } from 'react';
import clsx from 'clsx';

interface StatCardProps {
    title: string;
    value: string | number;
    subtitle?: string;
    trend?: 'up' | 'down' | 'neutral';
    trendValue?: string;
    icon?: ReactNode;
    colorScheme?: 'blue' | 'green' | 'red' | 'purple' | 'orange';
}

const colorStyles = {
    blue: 'bg-blue-50 text-blue-600',
    green: 'bg-green-50 text-green-600',
    red: 'bg-red-50 text-red-600',
    purple: 'bg-purple-50 text-purple-600',
    orange: 'bg-orange-50 text-orange-600',
};

const gradientStyles = {
    blue: 'from-blue-500 to-blue-600 shadow-blue-500/20',
    green: 'from-green-500 to-green-600 shadow-green-500/20',
    red: 'from-red-500 to-red-600 shadow-red-500/20',
    purple: 'from-purple-500 to-purple-600 shadow-purple-500/20',
    orange: 'from-orange-500 to-orange-600 shadow-orange-500/20',
};

export function StatCard({
    title,
    value,
    subtitle,
    trend,
    trendValue,
    icon,
    colorScheme = 'blue'
}: StatCardProps) {

    return (
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-surface-100 hover:shadow-xl transition-all duration-300 group glass relative overflow-hidden">
            {/* Decorative gradient blob background for premium feel */}
            <div className={clsx(
                "absolute -right-8 -top-8 w-32 h-32 rounded-full opacity-10 bg-gradient-to-br blur-2xl group-hover:opacity-20 transition-opacity",
                gradientStyles[colorScheme]
            )} />

            <div className="flex justify-between items-start mb-4 relative z-10">
                <div>
                    <h3 className="text-sm font-medium text-gray-500">{title}</h3>
                    <div className="mt-2 flex items-baseline gap-2">
                        <span className="text-3xl font-bold text-gray-900 tracking-tight">{value}</span>
                    </div>
                </div>

                {icon && (
                    <div className={clsx(
                        "p-3 rounded-2xl transition-transform group-hover:scale-110 duration-300 flex-shrink-0",
                        colorStyles[colorScheme]
                    )}>
                        {icon}
                    </div>
                )}
            </div>

            {(trend || subtitle) && (
                <div className="mt-4 flex items-center justify-between text-sm relative z-10">
                    {trend && (
                        <span className={clsx(
                            "font-medium px-2 py-0.5 rounded-full flex items-center gap-1",
                            trend === 'up' ? 'text-green-700 bg-green-50' :
                                trend === 'down' ? 'text-red-700 bg-red-50' :
                                    'text-gray-700 bg-gray-50'
                        )}>
                            {trend === 'up' ? '↑' : trend === 'down' ? '↓' : '→'}
                            {trendValue}
                        </span>
                    )}
                    {subtitle && (
                        <span className="text-gray-400">{subtitle}</span>
                    )}
                </div>
            )}
        </div>
    );
}
