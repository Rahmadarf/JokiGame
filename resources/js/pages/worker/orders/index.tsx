import { Head, usePage } from '@inertiajs/react';
import { Link } from '@inertiajs/react';
import { ArrowRight, Gamepad2, Trophy } from 'lucide-react';
import type { PageProps } from '@inertiajs/core';
import { Button } from '@/components/ui/button';
import { StatusBadge } from '@/components/status-badge';
import { PageContainer } from '@/components/page-container';
import { Pagination } from '@/components/pagination';

type OrderItem = {
    id: number;
    customer_name: string;
    current_rank: string | null;
    target_rank: string;
    worker_commission: string;
    status: string;
    deadline: string | null;
    game: { id: number; name: string };
};

type WorkerOrdersProps = PageProps<{
    orders: { data: OrderItem[]; links: any[] };
    filters: { status?: string };
}>;

function formatRupiah(value: number): string {
    return `Rp ${value.toLocaleString('id-ID')}`;
}

export default function WorkerOrdersIndex() {
    const { orders, filters } = usePage<WorkerOrdersProps>().props;

    return (
        <>
            <Head title="My Orders" />
            <PageContainer
                title="My Orders"
                subtitle="Lihat semua order yang diberikan kepada Anda"
            >
                {/* Filter */}
                <form method="get" className="flex gap-2">
                    <select
                        name="status"
                        defaultValue={filters.status ?? ''}
                        className="flex h-10 rounded-md border border-input bg-background px-3 py-2 text-sm"
                    >
                        <option value="">All Status</option>
                        <option value="pending">Pending</option>
                        <option value="in_progress">In Progress</option>
                        <option value="completed">Completed</option>
                        <option value="cancelled">Cancelled</option>
                    </select>
                    <Button type="submit" variant="secondary">Filter</Button>
                </form>

                {/* Orders Grid */}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {orders.data.length === 0 ? (
                        <div className="col-span-full flex flex-col items-center gap-3 py-16 text-center">
                            <div className="rounded-full bg-muted p-4">
                                <Gamepad2 className="size-8 text-muted-foreground" />
                            </div>
                            <p className="text-muted-foreground">Tidak ada order</p>
                        </div>
                    ) : (
                        orders.data.map((order) => (
                            <div
                                key={order.id}
                                className="group rounded-xl border border-sidebar-border bg-card p-5 transition-all duration-200 hover:border-cyan-500/30 hover:shadow-lg hover:shadow-cyan-500/10"
                            >
                                <div className="flex items-center justify-between mb-3">
                                    <h3 className="font-bold text-lg">{order.game?.name ?? '-'}</h3>
                                    <StatusBadge status={order.status} />
                                </div>
                                <div className="mb-4 space-y-2 text-sm">
                                    <div className="flex justify-between">
                                        <span className="text-muted-foreground">Customer:</span>
                                        <span className="font-medium">{order.customer_name}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-muted-foreground">Rank:</span>
                                        <span>{order.current_rank ?? '-'} → {order.target_rank}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-muted-foreground">Commission:</span>
                                        <span className="font-bold text-green-400">
                                            {formatRupiah(Number(order.worker_commission))}
                                        </span>
                                    </div>
                                    {order.deadline && (
                                        <div className="flex justify-between">
                                            <span className="text-muted-foreground">Deadline:</span>
                                            <span>{new Date(order.deadline).toLocaleDateString('id-ID')}</span>
                                        </div>
                                    )}
                                </div>
                                <Button asChild className="w-full bg-gradient-to-r from-cyan-600 to-green-600 hover:from-cyan-500 hover:to-green-500">
                                    <Link href={`/worker/orders/${order.id}`}>
                                        <Trophy className="mr-2 size-4" />
                                        Detail
                                        <ArrowRight className="ml-auto size-3.5 opacity-60 group-hover:translate-x-1 transition-transform" />
                                    </Link>
                                </Button>
                            </div>
                        ))
                    )}
                </div>

                {orders.data.length > 0 && <Pagination links={orders.links} />}
            </PageContainer>
        </>
    );
}