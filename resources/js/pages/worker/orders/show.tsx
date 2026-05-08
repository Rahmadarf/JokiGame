import { Head, usePage } from '@inertiajs/react';
import { Form } from '@inertiajs/react';
import { ArrowLeft, Trophy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { StatusBadge } from '@/components/status-badge';
import { PageContainer } from '@/components/page-container';
import type { PageProps } from '@inertiajs/core';

type OrderDetail = {
    id: number;
    customer_name: string;
    customer_phone: string | null;
    current_rank: string | null;
    target_rank: string;
    worker_commission: string;
    status: string;
    deadline: string | null;
    notes: string | null;
    completed_at: string | null;
    game: { id: number; name: string };
};

type WorkerOrderShowProps = PageProps<{ order: OrderDetail }>;

function formatRupiah(value: number): string {
    return `Rp ${value.toLocaleString('id-ID')}`;
}

export default function WorkerOrderShow() {
    const { order } = usePage<WorkerOrderShowProps>().props;

    return (
        <>
            <Head title={`Order - ${order.game?.name}`} />
            <PageContainer
                title={order.game?.name}
                subtitle={`Order #${order.id}`}
                actions={<StatusBadge status={order.status} />}
            >
                {/* Order Details */}
                <div className="rounded-xl border border-sidebar-border bg-gradient-to-br from-cyan-900/20 to-green-900/20 p-6">
                    <div className="grid grid-cols-2 gap-6">
                        <div>
                            <p className="text-sm text-muted-foreground">Customer</p>
                            <p className="font-semibold">{order.customer_name}</p>
                            {order.customer_phone && <p className="text-sm text-muted-foreground">{order.customer_phone}</p>}
                        </div>
                        <div>
                            <p className="text-sm text-muted-foreground">Rank Goal</p>
                            <p className="font-semibold text-cyan-400">{order.current_rank ?? '-'} → {order.target_rank}</p>
                        </div>
                        <div>
                            <p className="text-sm text-muted-foreground">Commission</p>
                            <p className="text-2xl font-bold text-green-400">
                                {formatRupiah(Number(order.worker_commission))}
                            </p>
                        </div>
                        <div>
                            <p className="text-sm text-muted-foreground">Deadline</p>
                            <p className="font-semibold">
                                {order.deadline ? new Date(order.deadline).toLocaleDateString('id-ID') : '-'}
                            </p>
                        </div>
                        {order.notes && (
                            <div className="col-span-2">
                                <p className="text-sm text-muted-foreground">Notes</p>
                                <p>{order.notes}</p>
                            </div>
                        )}
                        {order.completed_at && (
                            <div>
                                <p className="text-sm text-muted-foreground">Completed At</p>
                                <p className="font-semibold text-green-400">
                                    {new Date(order.completed_at).toLocaleString('id-ID')}
                                </p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Update Status */}
                {order.status !== 'completed' && order.status !== 'cancelled' && (
                    <div className="rounded-xl border border-sidebar-border bg-gradient-to-br from-cyan-900/20 to-purple-900/20 p-6">
                        <h2 className="mb-4 flex items-center gap-2 font-semibold">
                            <Trophy className="size-4 text-cyan-400" />
                            Update Status
                        </h2>
                        <Form
                            method="post"
                            action={`/worker/orders/${order.id}/update-status`}
                            className="flex flex-wrap items-end gap-3"
                        >
                            <div className="flex flex-col gap-1.5">
                                <label className="text-xs text-muted-foreground">Status</label>
                                <select
                                    name="status"
                                    defaultValue={order.status}
                                    className="flex h-10 rounded-md border border-input bg-background px-3 py-2 text-sm"
                                >
                                    <option value="pending">Pending</option>
                                    <option value="in_progress">In Progress</option>
                                    <option value="completed">Completed</option>
                                    <option value="cancelled">Cancelled</option>
                                </select>
                            </div>
                            <div className="flex flex-1 flex-col gap-1.5">
                                <label className="text-xs text-muted-foreground">Catatan (opsional)</label>
                                <Input name="notes" placeholder="Catatan..." />
                            </div>
                            <Button
                                type="submit"
                                className="bg-gradient-to-r from-cyan-600 to-green-600 hover:from-cyan-500 hover:to-green-500 whitespace-nowrap"
                            >
                                Update
                            </Button>
                        </Form>
                        <p className="mt-2 text-xs text-muted-foreground">
                            * Mengubah status ke "Completed" akan otomatis menambahkan komisi ke balance Anda.
                        </p>
                    </div>
                )}

                {/* Back */}
                <div>
                    <Button asChild variant="ghost" className="text-muted-foreground hover:text-foreground">
                        <a href="/worker/orders">
                            <ArrowLeft className="mr-2 size-4" />
                            Kembali ke Orders
                        </a>
                    </Button>
                </div>
            </PageContainer>
        </>
    );
}