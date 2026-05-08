import { type LucideIcon } from 'lucide-react';

type CardColor = 'purple' | 'cyan' | 'green' | 'red' | 'yellow' | 'pink' | 'orange';

const COLOR_CONFIG: Record<CardColor, { bg: string; icon: string; border: string; text: string }> = {
    purple: {
        bg: 'bg-purple-500/20',
        icon: 'text-purple-400',
        border: 'hover:border-purple-500/50',
        text: 'text-purple-300',
    },
    cyan: {
        bg: 'bg-cyan-500/20',
        icon: 'text-cyan-400',
        border: 'hover:border-cyan-500/50',
        text: 'text-cyan-300',
    },
    green: {
        bg: 'bg-green-500/20',
        icon: 'text-green-400',
        border: 'hover:border-green-500/50',
        text: 'text-green-300',
    },
    red: {
        bg: 'bg-red-500/20',
        icon: 'text-red-400',
        border: 'hover:border-red-500/50',
        text: 'text-red-300',
    },
    yellow: {
        bg: 'bg-yellow-500/20',
        icon: 'text-yellow-400',
        border: 'hover:border-yellow-500/50',
        text: 'text-yellow-300',
    },
    pink: {
        bg: 'bg-pink-500/20',
        icon: 'text-pink-400',
        border: 'hover:border-pink-500/50',
        text: 'text-pink-300',
    },
    orange: {
        bg: 'bg-orange-500/20',
        icon: 'text-orange-400',
        border: 'hover:border-orange-500/50',
        text: 'text-orange-300',
    },
};

interface StatCardProps {
    title: string;
    value: string | number;
    icon: LucideIcon;
    color?: CardColor;
    className?: string;
    delay?: number;
}

export function StatCard({
    title,
    value,
    icon: Icon,
    color = 'purple',
    className = '',
    delay = 0,
}: StatCardProps) {
    const config = COLOR_CONFIG[color];

    return (
        <div
            className={[
                'group relative overflow-hidden rounded-xl border border-sidebar-border bg-card p-5',
                'transition-all duration-300 ease-out',
                'hover:border-opacity-60 card-glow-hover',
                'animate-fade-in-up',
                className,
            ].filter(Boolean).join(' ')}
            style={delay ? { animationDelay: `${delay}ms` } : undefined}
        >
            {/* Background gradient decoration */}
            <div
                className={[
                    'pointer-events-none absolute -right-4 -top-4 h-24 w-24 rounded-full opacity-0 transition-opacity duration-300',
                    'group-hover:opacity-20',
                    config.bg,
                ].join(' ')}
            />

            <div className="flex items-start justify-between gap-4">
                <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-muted-foreground">{title}</p>
                    <p className="mt-1.5 truncate text-2xl font-bold tracking-tight">{value}</p>
                </div>
                <div
                    className={[
                        'rounded-xl p-3 transition-transform duration-300',
                        'group-hover:scale-110',
                        config.bg,
                        config.icon,
                    ].join(' ')}
                >
                    <Icon className="size-5" />
                </div>
            </div>

            {/* Bottom border glow on hover */}
            <div
                className={[
                    'absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r transition-all duration-500',
                    color === 'purple' ? 'from-purple-500 to-cyan-500' :
                    color === 'cyan' ? 'from-cyan-500 to-green-500' :
                    color === 'green' ? 'from-green-500 to-cyan-500' :
                    color === 'yellow' ? 'from-yellow-500 to-orange-500' :
                    color === 'red' ? 'from-red-500 to-pink-500' :
                    color === 'pink' ? 'from-pink-500 to-purple-500' :
                    'from-orange-500 to-yellow-500',
                    'group-hover:w-full',
                ].join(' ')}
            />
        </div>
    );
}
