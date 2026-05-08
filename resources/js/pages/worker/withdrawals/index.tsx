import { Head, usePage } from '@inertiajs/react';
import { Form } from '@inertiajs/react';
import { ArrowRight, Wallet } from 'lucide-react';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { StatusBadge } from '@/components/status-badge';
import { BalanceCard } from '@/components/balance-card';
import { PageContainer } from '@/components/page-container';
import { Pagination } from '@/components/pagination';
import type { PageProps } from '@inertiajs/core';

type WorkerItem = {
    id: number;
    balance: string;
};

type WithdrawalItem = {
    id: number;
    amount: string;
    method: string;
    account_number: string;
    account_name: string;
    status: string;
    approved_at: string | null;
    created_at: string;
};

type WorkerWithdrawalsProps = PageProps<{
    worker: WorkerItem;
    withdrawals: { data: WithdrawalItem[]; links: any[] };
    filters: { status?: string };
}>;

function formatRupiah(value: number): string {
    return `Rp ${value.toLocaleString('id-ID')}`;
}

export default function WorkerWithdrawalsIndex() {
    const { worker, withdrawals, filters } = usePage<WorkerWithdrawalsProps>().props;

    return (
        <>
            <Head title="Withdrawals" />
            <PageContainer
                title="Withdrawals"
                subtitle="Tarik saldo hasil kerja Anda"
            >
                {/* Balance Card */}
                <BalanceCard
                    balance={Number(worker?.balance ?? 0)}
                    variant="cyan"
                    actionLabel="Request Penarikan"
                    actionHref="#withdraw-form"
                />

                {/* Withdrawal Request Form */}
                <div id="withdraw-form" className="rounded-xl border border-sidebar-border bg-gradient-to-br from-cyan-900/20 to-purple-900/20 p-6">
                    <h2 className="mb-4 font-semibold">Request Penarikan Saldo</h2>
                    <div className="mb-3 text-sm text-muted-foreground">
                        Min. penarikan: <span className="font-semibold text-cyan-400">Rp 10.000</span>
                    </div>
                    <Form method="post" action="/worker/withdrawals" className="grid gap-4">
                        <div className="grid gap-2">
                            <Label htmlFor="amount">Jumlah Penarikan (Rp)</Label>
                            <Input
                                id="amount"
                                name="amount"
                                type="number"
                                step="1000"
                                min="10000"
                                placeholder="Min. Rp 10.000"
                                required
                            />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="method">Metode</Label>
                            <select
                                id="method"
                                name="method"
                                required
                                className="flex h-10 rounded-md border border-input bg-background px-3 py-2 text-sm"
                            >
                                <option value="bank_transfer">Bank Transfer</option>
                                <option value="e_wallet">E-Wallet (OVO/Dana/Gopay)</option>
                                <option value="pulse">Pulsa</option>
                            </select>
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="account_number">Nomor Rekening / HP</Label>
                            <Input id="account_number" name="account_number" placeholder="Contoh: 081234567890" required />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="account_name">Nama Pemilik Akun</Label>
                            <Input id="account_name" name="account_name" placeholder="Nama sesuai di rekening" required />
                        </div>
                        <Button
                            type="submit"
                            className="w-fit bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-500 hover:to-purple-500"
                        >
                            <Wallet className="mr-2 size-4" />
                            Request Withdrawal
                        </Button>
                    </Form>
                </div>

                {/* History */}
                <div className="rounded-xl border border-sidebar-border bg-card overflow-hidden">
                    <div className="flex items-center justify-between border-b border-sidebar-border p-5">
                        <h2 className="font-semibold">Riwayat Withdrawal</h2>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[500px]">
                            <thead>
                                <tr className="border-b border-sidebar-border bg-gradient-to-r from-cyan-900/30 to-green-900/20">
                                    <th className="whitespace-nowrap px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Tanggal</th>
                                    <th className="whitespace-nowrap px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Jumlah</th>
                                    <th className="whitespace-nowrap px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Metode</th>
                                    <th className="whitespace-nowrap px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {withdrawals.data.length === 0 ? (
                                    <tr>
                                        <td colSpan={4} className="px-8 py-16 text-center">
                                            <div className="flex flex-col items-center gap-3">
                                                <div className="rounded-full bg-muted p-4">
                                                    <Wallet className="size-8 text-muted-foreground" />
                                                </div>
                                                <p className="text-muted-foreground">Belum ada riwayat withdrawal</p>
                                            </div>
                                        </td>
                                    </tr>
                                ) : (
                                    withdrawals.data.map((w) => (
                                        <tr
                                            key={w.id}
                                            className="border-b border-sidebar-border/50 text-sm transition-colors hover:bg-cyan-500/5"
                                        >
                                            <td className="px-4 py-3.5 text-muted-foreground">
                                                {new Date(w.created_at).toLocaleDateString('id-ID')}
                                            </td>
                                            <td className="px-4 py-3.5 font-bold text-yellow-400">
                                                {formatRupiah(Number(w.amount))}
                                            </td>
                                            <td className="px-4 py-3.5 capitalize text-muted-foreground">
                                                {w.method.replace('_', ' ')}
                                            </td>
                                            <td className="px-4 py-3.5">
                                                <StatusBadge status={w.status} size="sm" />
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