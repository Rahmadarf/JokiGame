import { Head } from '@inertiajs/react';
import {
    CheckCircle,
    Clock,
    Gamepad2,
    Loader2,
    TrendingUp,
    Wallet,
    XCircle,
} from 'lucide-react';
import type { PageProps } from '@inertiajs/core';
import { StatCard } from '@/components/stat-card';
import { StatusBadge } from '@/components/status-badge';
import { PageContainer } from '@/components/page-container';
import { BalanceCard } from '@/components/balance-card';

type WorkerDashboardProps = PageProps<{
    worker: any;
    stats: {
        balance: number;
        total_orders: number;
        completed_orders: number;
        in_progress_orders: number;
        pending_orders: number;
        total_earnings: number;
        pending_withdrawals: number;
        total_withdrawals: number;
    };
    recentOrders: any[];
}>;

function formatRupiah(value: number): string {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(value).replace(/(\s)/g, ''); // Remove space
}

export default function WorkerDashboard({ worker, stats, recentOrders }: WorkerDashboardProps) {
    return (
        <>
            <Head title="Worker Dashboard" />
            <PageContainer
                title="Dashboard"
                subtitle="Selamat datang di dashboard worker Joki Game"
            >
                {/* Balance Card */}
                <BalanceCard
                    balance={stats.balance}
                    variant="cyan"
                    actionLabel="Cairkan Saldo"
                    actionHref="/worker/withdrawals"
                />

                {/* Stats Grid */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <StatCard title="Total Earnings" value={formatRupiah(stats.total_earnings)} icon={TrendingUp} color="green" delay={0} />
                    <StatCard title="Completed Orders" value={stats.completed_orders} icon={CheckCircle} color="green" delay={100} />
                    <StatCard title="In Progress" value={stats.in_progress_orders} icon={Loader2} color="cyan" delay={200} />
                    <StatCard title="Pending" value={stats.pending_orders} icon={Clock} color="yellow" delay={300} />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <StatCard title="Total Orders" value={stats.total_orders} icon={Gamepad2} color="purple" delay={400} />
                    <StatCard title="Total Withdrawn" value={formatRupiah(stats.total_withdrawals)} icon={Wallet} color="orange" delay={500} />
                    <StatCard title="Pending Withdrawals" value={stats.pending_withdrawals} icon={XCircle} color="red" delay={600} />
                </div>

                {/* Recent Orders */}
                <div className="animate-fade-in-up animation-delay-800">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-lg font-bold">Recent Orders</h2>
                    </div>
                    <div className="rounded-xl border border-sidebar-border bg-card overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="border-b border-sidebar-border bg-gradient-to-r from-cyan-900/30 to-green-900/20">
                                        <th className="whitespace-nowrap px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Game</th>
                                        <th className="whitespace-nowrap px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Rank</th>
                                        <th className="whitespace-nowrap px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Commission</th>
                                        <th className="whitespace-nowrap px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {recentOrders.length === 0 ? (
                                        <tr>
                                            <td colSpan={4} className="px-8 py-16 text-center">
                                                <div className="flex flex-col items-center gap-3">
                                                    <div className="rounded-full bg-muted p-4">
                                                        <Gamepad2 className="size-8 text-muted-foreground" />
                                                    </div>
                                                    <p className="text-muted-foreground">Belum ada order</p>
                                                </div>
                                            </td>
                                        </tr>
                                    ) : (
                                        recentOrders.map((order) => (
                                            <tr key={order.id} className="border-b border-sidebar-border/50 text-sm transition-colors hover:bg-cyan-500/5">
                                                <td className="px-4 py-3.5 font-medium">{order.game?.name ?? '-'}</td>
                                                <td className="px-4 py-3.5">
                                                    <span className="text-xs text-muted-foreground">{order.current_rank ?? '-'} → </span>
                                                    <span>{order.target_rank}</span>
                                                </td>
                                                <td className="px-4 py-3.5 font-semibold text-green-400">
                                                    {formatRupiah(Number(order.worker_commission))}
                                                </td>
                                                <td className="px-4 py-3.5">
                                                    <StatusBadge status={order.status} size="sm" />
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </PageContainer>
        </>
    );
}