import { Form, Head, usePage } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import InputError from '@/components/input-error';
import { PageContainer } from '@/components/page-container';

type Order = {
    id: number;
    customer_name: string;
    current_rank: string | null;
    target_rank: string;
    price: string;
    worker_commission: string;
    status: string;
};

type PageProps = { order: Order; games: any[]; workers: any[] };

export default function AdminOrdersEdit() {
    const { order } = usePage<PageProps>().props;
    const { errors } = usePage().props;

    return (
        <>
            <Head title="Edit Order" />
            <PageContainer
                title="Edit Order"
                subtitle={`Edit order - ${order.customer_name}`}
            >
                <div className="rounded-xl border border-sidebar-border bg-gradient-to-br from-pink-900/20 to-purple-900/20 p-6 max-w-xl">
                    <Form
                        method="post"
                        action={`/admin/orders/${order.id}`}
                        className="flex flex-col gap-4"
                    >
                        <input type="hidden" name="_method" value="put" />
                        <div className="flex flex-col gap-4">
                            <div className="grid gap-2">
                                <Label>Customer Name</Label>
                                <Input name="customer_name" defaultValue={order.customer_name} required />
                                <InputError message={errors.customer_name} />
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                                <div className="grid gap-2">
                                    <Label>Current Rank</Label>
                                    <Input name="current_rank" defaultValue={order.current_rank ?? ''} />
                                </div>
                                <div className="grid gap-2">
                                    <Label>Target Rank</Label>
                                    <Input name="target_rank" defaultValue={order.target_rank} required />
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                                <div className="grid gap-2">
                                    <Label>Price (Rp)</Label>
                                    <Input name="price" type="number" step="1000" defaultValue={order.price} required />
                                    <InputError message={errors.price} />
                                </div>
                                <div className="grid gap-2">
                                    <Label>Commission (Rp)</Label>
                                    <Input name="worker_commission" type="number" step="1000" defaultValue={order.worker_commission} />
                                    <InputError message={errors.worker_commission} />
                                </div>
                            </div>
                            <div className="grid gap-2">
                                <Label>Status</Label>
                                <select
                                    name="status"
                                    defaultValue={order.status}
                                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                                >
                                    <option value="pending">Pending</option>
                                    <option value="in_progress">In Progress</option>
                                    <option value="completed">Completed</option>
                                    <option value="cancelled">Cancelled</option>
                                </select>
                                <InputError message={errors.status} />
                            </div>
                            <div className="flex gap-3 pt-4">
                                <Button type="submit" className="bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500">
                                    Update Order
                                </Button>
                                <Button asChild variant="outline" className="border-pink-500/30">
                                    <a href="/admin/orders">Cancel</a>
                                </Button>
                            </div>
                        </div>
                    </Form>
                </div>
            </PageContainer>
        </>
    );
}