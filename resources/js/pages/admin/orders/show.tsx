import { Head, usePage } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { StatusBadge } from '@/components/status-badge';
import { PageContainer } from '@/components/page-container';
import type { PageProps } from '@inertiajs/core';

type OrderDetail = {
    id: number;
    customer_name: string;
    customer_phone: string | null;
    current_rank: string | null;
    target_rank: string;
    price: string;
    worker_commission: string;
    status: string;
    deadline: string | null;
    notes: string | null;
    completed_at: string | null;
    game: { id: number; name: string };
    worker: { id: number; user: { name: string } } | null;
    admin: { id: number; name: string };
};

type PagePropsType = { order: OrderDetail };

function formatRupiah(value: number): string {
    return `Rp ${value.toLocaleString('id-ID')}`;
}

export default function AdminOrderShow() {
    const { order } = usePage<PagePropsType>().props;

    return (
        <>
            <Head title={`Order #${order.id}`} />
            <PageContainer
                title={`Order #${order.id}`}
                subtitle={order.game.name}
                actions={
                    <div className="flex items-center gap-3">
                        <StatusBadge status={order.status} />
                        <Button asChild variant="outline" className="border-pink-500/30">
                            <a href="/admin/orders">← Kembali</a>
                        </Button>
                    </div>
                }
            >
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                    {/* Customer Detail Card */}
                    <div className="rounded-xl border border-sidebar-border bg-gradient-to-br from-pink-900/20 to-purple-900/20 p-6">
                        <h2 className="mb-4 flex items-center gap-2 font-semibold text-pink-400">Detail Customer</h2>
                        <div className="space-y-3 text-sm">
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Nama:</span>
                                <span className="font-medium">{order.customer_name}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Phone:</span>
                                <span>{order.customer_phone ?? '-'}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Rank Awal:</span>
                                <span>{order.current_rank ?? '-'}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Rank Tujuan:</span>
                                <span className="font-bold text-cyan-400">{order.target_rank}</span>
                            </div>
                            {order.deadline && (
                                <div className="flex justify-between">
                                    <span className="text-muted-foreground">Deadline:</span>
                                    <span>{new Date(order.deadline).toLocaleDateString('id-ID')}</span>
                                </div>
                            )}
                            {order.notes && (
                                <div className="flex flex-col gap-1">
                                    <span className="text-muted-foreground">Catatan:</span>
                                    <span>{order.notes}</span>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Order Detail Card */}
                    <div className="rounded-xl border border-sidebar-border bg-gradient-to-br from-purple-900/20 to-cyan-900/20 p-6">
                        <h2 className="mb-4 flex items-center gap-2 font-semibold text-purple-400">Detail Order</h2>
                        <div className="space-y-3 text-sm">
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Harga:</span>
                                <span className="font-bold">{formatRupiah(Number(order.price))}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Komisi Worker:</span>
                                <span className="font-bold text-green-400">{formatRupiah(Number(order.worker_commission))}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Worker:</span>
                                <span>{order.worker?.user?.name ?? '-'}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Admin:</span>
                                <span>{order.admin?.name}</span>
                            </div>
                            {order.completed_at && (
                                <div className="flex justify-between">
                                    <span className="text-muted-foreground">Selesai:</span>
                                    <span className="text-green-400">{new Date(order.completed_at).toLocaleDateString('id-ID')}</span>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                <div className="mt-2 flex gap-3">
                    <Button asChild className="bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500">
                        <a href={`/admin/orders/${order.id}/edit`}>Edit Order</a>
                    </Button>
                </div>
            </PageContainer>
        </>
    );
}