import { type LucideIcon, ArrowUpRight } from 'lucide-react';

interface BalanceCardProps {
    balance: string | number;
    currency?: string;
    label?: string;
    icon?: LucideIcon;
    ctaLabel?: string;
    ctaHref?: string;
    onCtaClick?: () => void;
    className?: string;
    color?: 'purple' | 'cyan' | 'green';
}

const COLOR_MAP = {
    purple: {
        gradient: 'from-purple-900/60 via-purple-800/40 to-cyan-800/30',
        accent: 'text-purple-300',
        border: 'border-purple-500/30',
        btn: 'from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-400',
    },
    cyan: {
        gradient: 'from-cyan-900/60 via-cyan-800/40 to-purple-800/30',
        accent: 'text-cyan-300',
        border: 'border-cyan-500/30',
        btn: 'from-cyan-600 to-cyan-500 hover:from-cyan-500 hover:to-cyan-400',
    },
    green: {
        gradient: 'from-green-900/60 via-green-800/40 to-cyan-800/30',
        accent: 'text-green-300',
        border: 'border-green-500/30',
        btn: 'from-green-600 to-green-500 hover:from-green-500 hover:to-green-400',
    },
};

function formatCurrency(value: string | number, currency = 'Rp'): string {
    const num = typeof value === 'string' ? parseFloat(value) : value;
    if (isNaN(num)) return `${currency} 0`;
    return `${currency} ${num.toLocaleString('id-ID')}`;
}

export function BalanceCard({
    balance,
    currency = 'Rp',
    label = 'Saldo Available',
    icon: Icon,
    ctaLabel,
    ctaHref,
    onCtaClick,
    className = '',
    color = 'cyan',
}: BalanceCardProps) {
    const theme = COLOR_MAP[color];

    return (
        <div
            className={[
                'relative overflow-hidden rounded-2xl border p-6',
                `bg-gradient-to-br ${theme.gradient}`,
                theme.border,
                'animate-fade-in-up',
                className,
            ].filter(Boolean).join(' ')}
        >
            {/* Animated background orbs */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-purple-500/10 blur-2xl" />
                <div className="absolute -bottom-8 -left-8 h-32 w-32 rounded-full bg-cyan-500/10 blur-2xl" />
            </div>

            <div className="relative z-10">
                <div className="flex items-start justify-between">
                    <div className="flex-1">
                        <p className={`text-sm font-medium ${theme.accent} opacity-80`}>{label}</p>
                        <p className={`mt-2 text-4xl font-black tracking-tight ${theme.accent}`}>
                            {formatCurrency(balance, currency)}
                        </p>
                    </div>
                    {Icon && (
                        <div className={`rounded-xl bg-white/10 p-3 ${theme.accent} animate-float`}>
                            <Icon className="size-6" />
                        </div>
                    )}
                </div>

                {(ctaLabel || onCtaClick) && (
                    <div className="mt-5">
                        {ctaHref ? (
                            <a
                                href={ctaHref}
                                className={[
                                    'inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold text-white',
                                    `bg-gradient-to-r ${theme.btn}`,
                                    'transition-all duration-200 hover:scale-105 hover:shadow-lg',
                                ].join(' ')}
                            >
                                {ctaLabel}
                                <ArrowUpRight className="size-4" />
                            </a>
                        ) : (
                            <button
                                onClick={onCtaClick}
                                className={[
                                    'inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold text-white',
                                    `bg-gradient-to-r ${theme.btn}`,
                                    'transition-all duration-200 hover:scale-105 hover:shadow-lg',
                                ].join(' ')}
                            >
                                {ctaLabel}
                                <ArrowUpRight className="size-4" />
                            </button>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
