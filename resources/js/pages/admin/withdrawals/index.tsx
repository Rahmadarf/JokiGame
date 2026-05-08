import { Head, usePage } from '@inertiajs/react';
import { Form } from '@inertiajs/react';
import { ArrowRight, Wallet, XCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { StatusBadge } from '@/components/status-badge';
import { PageContainer } from '@/components/page-container';
import { Pagination } from '@/components/pagination';

type WithdrawalItem = {
    id: number;
    amount: string;
    method: string;
    account_number: string;
    account_name: string;
    status: string;
    approved_at: string | null;
    admin_notes: string | null;
    worker: { id: number; user: { name: string } };
};

type WithdrawalsPageProps = {
    withdrawals: { data: WithdrawalItem[]; links: any[] };
    filters: { status?: string };
};

function formatRupiah(value: number): string {
    return `Rp ${value.toLocaleString('id-ID')}`;
}

export default function AdminWithdrawalsIndex() {
    const { withdrawals, filters } = usePage<WithdrawalsPageProps>().props;

    return (
        <>
            <Head title="Withdrawals" />
            <PageContainer
                title="Withdrawals"
                subtitle="Kelola permintaan penarikan saldo worker"
                actions={
                    <div className="flex items-center gap-2 rounded-lg border border-yellow-500/20 bg-yellow-500/10 px-3 py-1.5">
                        <XCircle className="size-4 text-yellow-400" />
                        <span className="text-xs font-medium text-yellow-400">
                            {withdrawals.data.filter((w) => w.status === 'pending').length} Pending
                        </span>
                    </div>
                }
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
                        <option value="approved">Approved</option>
                        <option value="rejected">Rejected</option>
                    </select>
                    <Button type="submit" variant="secondary">Filter</Button>
                </form>

                {/* Table */}
                <div className="rounded-xl border border-sidebar-border bg-card overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[600px]">
                            <thead>
                                <tr className="border-b border-sidebar-border bg-gradient-to-r from-yellow-900/30 to-orange-900/20">
                                    <th className="whitespace-nowrap px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Worker</th>
                                    <th className="whitespace-nowrap px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Amount</th>
                                    <th className="whitespace-nowrap px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Method</th>
                                    <th className="whitespace-nowrap px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Account</th>
                                    <th className="whitespace-nowrap px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Status</th>
                                    <th className="whitespace-nowrap px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {withdrawals.data.length === 0 ? (
                                    <tr>
                                        <td colSpan={6} className="px-8 py-16 text-center">
                                            <div className="flex flex-col items-center gap-3">
                                                <div className="rounded-full bg-muted p-4">
                                                    <Wallet className="size-8 text-muted-foreground" />
                                                </div>
                                                <p className="text-muted-foreground">Tidak ada data withdrawal</p>
                                            </div>
                                        </td>
                                    </tr>
                                ) : (
                                    withdrawals.data.map((w) => (
                                        <tr
                                            key={w.id}
                                            className="border-b border-sidebar-border/50 text-sm transition-colors hover:bg-yellow-500/5"
                                        >
                                            <td className="px-4 py-3.5 font-medium">{w.worker?.user?.name}</td>
                                            <td className="px-4 py-3.5 font-bold text-yellow-400">
                                                {formatRupiah(Number(w.amount))}
                                            </td>
                                            <td className="px-4 py-3.5 capitalize text-muted-foreground">
                                                {w.method.replace('_', ' ')}
                                            </td>
                                            <td className="px-4 py-3.5">
                                                <div className="text-xs text-muted-foreground">{w.account_name}</div>
                                                <div className="font-mono text-xs">{w.account_number}</div>
                                            </td>
                                            <td className="px-4 py-3.5">
                                                <StatusBadge status={w.status} size="sm" />
                                            </td>
                                            <td className="px-4 py-3.5">
                                                {w.status === 'pending' ? (
                                                    <div className="flex gap-2">
                                                        <Form method="post" action={`/admin/withdrawals/${w.id}/approve`}>
                                                            <Button
                                                                size="sm"
                                                                className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500"
                                                            >
                                                                Approve
                                                            </Button>
                                                        </Form>
                                                        <Form method="post" action={`/admin/withdrawals/${w.id}/reject`}>
                                                            <Button
                                                                size="sm"
                                                                variant="destructive"
                                                            >
                                                                Reject
                                                            </Button>
                                                        </Form>
                                                    </div>
                                                ) : (
                                                    <span className="text-xs text-muted-foreground">—</span>
                                                )}
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {withdrawals.data.length > 0 && <Pagination links={withdrawals.links} />}
            </PageContainer>
        </>
    );
}