import { Form, Head, usePage } from '@inertiajs/react';
import { Link } from '@inertiajs/react';
import { ArrowRight, Gamepad2, Plus, Trophy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { StatusBadge } from '@/components/status-badge';
import { PageContainer } from '@/components/page-container';
import { Pagination } from '@/components/pagination';

type OrderItem = {
    id: number;
    customer_name: string;
    customer_phone: string | null;
    current_rank: string | null;
    target_rank: string;
    price: string;
    worker_commission: string;
    status: string;
    deadline: string | null;
    game: { id: number; name: string };
    worker: { id: number; user: { name: string } } | null;
};

type OrdersPageProps = {
    orders: { data: OrderItem[]; links: any[] };
    games: { id: number; name: string }[];
    workers: { id: number; user: { name: string } }[];
    filters: { search?: string; status?: string; game_id?: string };
};

function formatRupiah(value: number): string {
    return `Rp ${value.toLocaleString('id-ID')}`;
}

export default function AdminOrdersIndex() {
    const { orders, games, workers, filters } = usePage<OrdersPageProps>().props;

    return (
        <>
            <Head title="Orders" />
            <PageContainer
                title="Orders"
                subtitle="Kelola semua pesanan joki"
                actions={
                    <Button asChild className="bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500">
                        <Link href="/admin/orders">
                            <Plus className="mr-2 size-4" /> New Order
                        </Link>
                    </Button>
                }
            >
                {/* Filter */}
                <div className="rounded-xl border border-sidebar-border bg-card p-4">
                    <form method="get" className="flex flex-wrap items-end gap-3">
                        <Input name="search" placeholder="Cari customer..." defaultValue={filters.search} className="w-48" />
                        <select name="status" defaultValue={filters.status ?? ''} className="flex h-10 rounded-md border border-input bg-background px-3 py-2 text-sm">
                            <option value="">All Status</option>
                            <option value="pending">Pending</option>
                            <option value="in_progress">In Progress</option>
                            <option value="completed">Completed</option>
                            <option value="cancelled">Cancelled</option>
                        </select>
                        <select name="game_id" defaultValue={filters.game_id ?? ''} className="flex h-10 rounded-md border border-input bg-background px-3 py-2 text-sm">
                            <option value="">All Games</option>
                            {games.map((g) => <option key={g.id} value={g.id}>{g.name}</option>)}
                        </select>
                        <Button type="submit" variant="secondary">Filter</Button>
                    </form>
                </div>

                {/* Add Order Form */}
                <div className="rounded-xl border border-sidebar-border bg-gradient-to-r from-pink-900/20 to-purple-900/20 p-5">
                    <p className="mb-3 text-xs font-bold uppercase tracking-widest text-pink-400/70">Tambah Order Baru</p>
                    <Form method="post" action="/admin/orders" className="flex flex-wrap items-end gap-3">
                        <select name="game_id" required className="flex h-10 rounded-md border border-input bg-background px-3 py-2 text-sm">
                            <option value="">Game</option>
                            {games.map((g) => <option key={g.id} value={g.id}>{g.name}</option>)}
                        </select>
                        <select name="worker_id" className="flex h-10 rounded-md border border-input bg-background px-3 py-2 text-sm">
                            <option value="">Tanpa Worker</option>
                            {workers.map((w) => <option key={w.id} value={w.id}>{w.user.name}</option>)}
                        </select>
                        <Input name="customer_name" placeholder="Nama Customer" required className="w-40" />
                        <Input name="current_rank" placeholder="Rank Awal" className="w-28" />
                        <Input name="target_rank" placeholder="Rank Tujuan" required className="w-28" />
                        <Input name="price" type="number" step="1000" placeholder="Harga" required className="w-32" />
                        <Input name="worker_commission" type="number" step="1000" placeholder="Komisi" className="w-28" />
                        <Input name="deadline" type="date" className="w-36" />
                        <Button type="submit" className="bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 whitespace-nowrap">
                            <Plus className="mr-2 size-4" /> Add
                        </Button>
                    </Form>
                </div>

                {/* Table */}
                <div className="rounded-xl border border-sidebar-border bg-card overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[700px]">
                            <thead>
                                <tr className="border-b border-sidebar-border bg-gradient-to-r from-pink-900/30 to-purple-900/20">
                                    <th className="whitespace-nowrap px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Customer</th>
                                    <th className="whitespace-nowrap px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Game</th>
                                    <th className="whitespace-nowrap px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Worker</th>
                                    <th className="whitespace-nowrap px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Rank</th>
                                    <th className="whitespace-nowrap px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Price</th>
                                    <th className="whitespace-nowrap px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Status</th>
                                    <th className="whitespace-nowrap px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {orders.data.length === 0 ? (
                                    <tr>
                                        <td colSpan={7} className="px-8 py-16 text-center">
                                            <div className="flex flex-col items-center gap-3">
                                                <div className="rounded-full bg-muted p-4">
                                                    <Trophy className="size-8 text-muted-foreground" />
                                                </div>
                                                <p className="text-muted-foreground">Tidak ada order</p>
                                            </div>
                                        </td>
                                    </tr>
                                ) : (
                                    orders.data.map((order) => (
                                        <tr
                                            key={order.id}
                                            className="border-b border-sidebar-border/50 text-sm transition-colors hover:bg-pink-500/5"
                                        >
                                            <td className="px-4 py-3.5">
                                                <div className="font-medium">{order.customer_name}</div>
                                                <div className="text-xs text-muted-foreground">{order.customer_phone ?? '-'}</div>
                                            </td>
                                            <td className="px-4 py-3.5 text-muted-foreground">{order.game?.name}</td>
                                            <td className="px-4 py-3.5 text-muted-foreground">{order.worker?.user?.name ?? '-'}</td>
                                            <td className="px-4 py-3.5">
                                                <span className="text-xs text-muted-foreground">{order.current_rank ?? '-'} → </span>
                                                <span className="font-medium">{order.target_rank}</span>
                                            </td>
                                            <td className="px-4 py-3.5 font-semibold text-green-400">
                                                {formatRupiah(Number(order.price))}
                                            </td>
                                            <td className="px-4 py-3.5">
                                                <StatusBadge status={order.status} size="sm" />
                                            </td>
                                            <td className="px-4 py-3.5">
                                                <Button asChild size="sm" variant="ghost" className="text-pink-400 hover:text-pink-300 hover:bg-pink-500/10">
                                                    <Link href={`/admin/orders/${order.id}/edit`}>
                                                        Edit <ArrowRight className="ml-1 size-3" />
                                                    </Link>
                                                </Button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {orders.data.length > 0 && <Pagination links={orders.links} />}
            </PageContainer>
        </>
    );
}