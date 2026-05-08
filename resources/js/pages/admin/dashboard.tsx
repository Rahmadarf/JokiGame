import { Head } from '@inertiajs/react';
import { Link } from '@inertiajs/react';
import {
    ArrowRight,
    CheckCircle,
    Clock,
    Gamepad2,
    Loader2,
    Plus,
    TrendingUp,
    Users,
    Wallet,
    XCircle,
} from 'lucide-react';
import type { PageProps } from '@inertiajs/core';
import { StatCard } from '@/components/stat-card';
import { StatusBadge } from '@/components/status-badge';
import { PageContainer } from '@/components/page-container';
import { Button } from '@/components/ui/button';

type AdminDashboardProps = PageProps<{
    stats: {
        total_workers: number;
        active_workers: number;
        total_orders: number;
        pending_orders: number;
        in_progress_orders: number;
        completed_orders: number;
        cancelled_orders: number;
        total_revenue: number;
        total_commission: number;
        pending_withdrawals: number;
        total_withdrawals_pending: number;
        workers_balance: number;
    };
    recentOrders: any[];
    recentWithdrawals: any[];
}>;

function formatRupiah(value: number): string {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0, // Set ke 0 agar tidak ada ,00 di belakang
        maximumFractionDigits: 0,
    }).format(value).replace(/(\s)/g, ''); // Menghapus spasi otomatis jika ada
}

export default function AdminDashboard({ stats, recentOrders, recentWithdrawals }: AdminDashboardProps) {
    return (
        <>
            <Head title="Admin Dashboard" />
            <PageContainer
                title="Dashboard"
                subtitle="Selamat datang di panel admin Joki Game"
                actions={
                    <>
                        <Button asChild variant="outline" className="border-purple-500/30 text-purple-400 hover:bg-purple-500/10">
                            <Link href="/admin/workers/create">
                                <Plus className="mr-2 size-4" />
                                Add Worker
                            </Link>
                        </Button>
                        <Button asChild className="bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500">
                            <Link href="/admin/orders">
                                <Plus className="mr-2 size-4" />
                                New Order
                            </Link>
                        </Button>
                    </>
                }
            >
                {/* Stats Grid - Row 1 */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <StatCard title="Total Workers" value={stats.total_workers} icon={Users} color="purple" delay={0} />
                    <StatCard title="Total Orders" value={stats.total_orders} icon={Gamepad2} color="cyan" delay={100} />
                    <StatCard title="Completed" value={stats.completed_orders} icon={CheckCircle} color="green" delay={200} />
                    <StatCard title="Total Revenue" value={formatRupiah(stats.total_revenue)} icon={TrendingUp} color="pink" delay={300} />
                </div>

                {/* Stats Grid - Row 2 */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <StatCard title="Pending Orders" value={stats.pending_orders} icon={Clock} color="yellow" delay={400} />
                    <StatCard title="In Progress" value={stats.in_progress_orders} icon={Loader2} color="cyan" delay={500} />
                    <StatCard title="Workers Balance" value={formatRupiah(stats.workers_balance)} icon={Wallet} color="orange" delay={600} />
                    <StatCard
                        title="Pending Withdrawals"
                        value={`${stats.pending_withdrawals} (${formatRupiah(stats.total_withdrawals_pending)})`}
                        icon={XCircle}
                        color="red"
                        delay={700}
                    />
                </div>

                {/* Recent Orders */}
                <div className="animate-fade-in-up animation-delay-800">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-lg font-bold">Recent Orders</h2>
                        <Link
                            href="/admin/orders"
                            className="text-sm text-purple-400 hover:text-purple-300 flex items-center gap-1 font-medium"
                        >
                            View All <ArrowRight className="size-3.5" />
                        </Link>
                    </div>
                    <div className="rounded-xl border border-sidebar-border bg-card overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="border-b border-sidebar-border bg-gradient-to-r from-purple-900/30 to-cyan-900/20">
                                        <th className="whitespace-nowrap px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                                            Customer
                                        </th>
                                        <th className="whitespace-nowrap px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                                            Game
                                        </th>
                                        <th className="whitespace-nowrap px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                                            Worker
                                        </th>
                                        <th className="whitespace-nowrap px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                                            Price
                                        </th>
                                        <th className="whitespace-nowrap px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                                            Status
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {recentOrders.length === 0 ? (
                                        <tr>
                                            <td colSpan={5} className="px-8 py-16 text-center">
                                                <div className="flex flex-col items-center gap-3">
                                                    <div className="rounded-full bg-muted p-4">
                                                        <Gamepad2 className="size-8 text-muted-foreground" />
                                                    </div>
                                                    <p className="text-muted-foreground">Belum ada order</p>
                                                </div>
                                            </td>
                                        </tr>
                                    ) : (
                                        recentOrders.map((order, idx) => (
                                            <tr
                                                key={order.id}
                                                className="border-b border-sidebar-border/50 text-sm transition-colors hover:bg-purple-500/5"
                                            >
                                                <td className="px-4 py-3.5 font-medium">{order.customer_name}</td>
                                                <td className="px-4 py-3.5 text-muted-foreground">{order.game?.name ?? '-'}</td>
                                                <td className="px-4 py-3.5">
                                                    {order.worker?.user?.name ? (
                                                        <span className="inline-flex items-center gap-1.5">
                                                            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-cyan-500 to-green-500 text-[10px] font-bold text-white">
                                                                {order.worker.user.name.charAt(0)}
                                                            </span>
                                                            {order.worker.user.name}
                                                        </span>
                                                    ) : (
                                                        <span className="text-muted-foreground">-</span>
                                                    )}
                                                </td>
                                                <td className="px-4 py-3.5 font-semibold text-green-400">
                                                    {formatRupiah(Number(order.price))}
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

                {/* Pending Withdrawals */}
                {recentWithdrawals.length > 0 && (
                    <div className="animate-fade-in-up animation-delay-900">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-lg font-bold">Pending Withdrawals</h2>
                            <Link
                                href="/admin/withdrawals"
                                className="text-sm text-yellow-400 hover:text-yellow-300 flex items-center gap-1 font-medium"
                            >
                                View All <ArrowRight className="size-3.5" />
                            </Link>
                        </div>
                        <div className="rounded-xl border border-yellow-500/20 bg-yellow-500/5 overflow-hidden">
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead>
                                        <tr className="border-b border-yellow-500/20">
                                            <th className="whitespace-nowrap px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-yellow-400/70">
                                                Worker
                                            </th>
                                            <th className="whitespace-nowrap px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-yellow-400/70">
                                                Amount
                                            </th>
                                            <th className="whitespace-nowrap px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-yellow-400/70">
                                                Method
                                            </th>
                                            <th className="whitespace-nowrap px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-yellow-400/70">
                                                Account
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {recentWithdrawals.map((w: any) => (
                                            <tr key={w.id} className="border-b border-yellow-500/10 text-sm">
                                                <td className="px-4 py-3.5 font-medium">{w.worker?.user?.name}</td>
                                                <td className="px-4 py-3.5 font-bold text-yellow-400">
                                                    {formatRupiah(Number(w.amount))}
                                                </td>
                                                <td className="px-4 py-3.5 capitalize text-muted-foreground">
                                                    {w.method.replace('_', ' ')}
                                                </td>
                                                <td className="px-4 py-3.5 text-muted-foreground">
                                                    {w.account_name} — {w.account_number}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                )}
            </PageContainer>
        </>
    );
}
