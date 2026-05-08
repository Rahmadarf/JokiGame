import { Form, Head, usePage } from '@inertiajs/react';
import { DollarSign, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { PageContainer } from '@/components/page-container';
import { Pagination } from '@/components/pagination';

type SalaryItem = {
    id: number;
    amount: string;
    period: string;
    paid_at: string | null;
    notes: string | null;
    worker: { id: number; user: { name: string } };
    admin: { id: number; name: string };
};

type SalariesPageProps = {
    salaries: { data: SalaryItem[]; links: any[] };
    workers: { id: number; user: { name: string } }[];
    filters: { worker_id?: string };
};

function formatRupiah(value: number): string {
    return `Rp ${value.toLocaleString('id-ID')}`;
}

export default function AdminSalariesIndex() {
    const { salaries, workers, filters } = usePage<SalariesPageProps>().props;

    return (
        <>
            <Head title="Salaries" />
            <PageContainer
                title="Salaries"
                subtitle="Bayar salary worker secara rutin"
            >
                {/* Pay Salary Form */}
                <div className="rounded-xl border border-sidebar-border bg-gradient-to-r from-orange-900/20 to-yellow-900/20 p-5">
                    <p className="mb-3 text-xs font-bold uppercase tracking-widest text-orange-400/70">Bayar Salary Worker</p>
                    <Form method="post" action="/admin/salaries" className="flex flex-wrap items-end gap-3">
                        <select name="worker_id" required className="flex h-10 rounded-md border border-input bg-background px-3 py-2 text-sm">
                            <option value="">Pilih Worker</option>
                            {workers.map((w) => <option key={w.id} value={w.id}>{w.user.name}</option>)}
                        </select>
                        <Input name="amount" type="number" step="1000" placeholder="Jumlah (Rp)" required className="w-48" />
                        <Input name="period" placeholder="Periode (contoh: Mei 2026)" required className="w-56" />
                        <Input name="notes" placeholder="Catatan (opsional)" className="flex-1" />
                        <Button type="submit" className="bg-gradient-to-r from-orange-600 to-yellow-600 hover:from-orange-500 hover:to-yellow-500 whitespace-nowrap">
                            <DollarSign className="mr-2 size-4" /> Bayar Salary
                        </Button>
                    </Form>
                </div>

                {/* Table */}
                <div className="rounded-xl border border-sidebar-border bg-card overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[500px]">
                            <thead>
                                <tr className="border-b border-sidebar-border bg-gradient-to-r from-orange-900/30 to-yellow-900/20">
                                    <th className="whitespace-nowrap px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Worker</th>
                                    <th className="whitespace-nowrap px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Jumlah</th>
                                    <th className="whitespace-nowrap px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Periode</th>
                                    <th className="whitespace-nowrap px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Tanggal Bayar</th>
                                    <th className="whitespace-nowrap px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Admin</th>
                                </tr>
                            </thead>
                            <tbody>
                                {salaries.data.length === 0 ? (
                                    <tr>
                                        <td colSpan={5} className="px-8 py-16 text-center">
                                            <div className="flex flex-col items-center gap-3">
                                                <div className="rounded-full bg-muted p-4">
                                                    <Users className="size-8 text-muted-foreground" />
                                                </div>
                                                <p className="text-muted-foreground">Belum ada salary yang dibayarkan</p>
                                            </div>
                                        </td>
                                    </tr>
                                ) : (
                                    salaries.data.map((s) => (
                                        <tr
                                            key={s.id}
                                            className="border-b border-sidebar-border/50 text-sm transition-colors hover:bg-orange-500/5"
                                        >
                                            <td className="px-4 py-3.5 font-medium">{s.worker?.user?.name}</td>
                                            <td className="px-4 py-3.5 font-bold text-green-400">
                                                {formatRupiah(Number(s.amount))}
                                            </td>
                                            <td className="px-4 py-3.5">{s.period}</td>
                                            <td className="px-4 py-3.5 text-muted-foreground">
                                                {s.paid_at ? new Date(s.paid_at).toLocaleDateString('id-ID') : '-'}
                                            </td>
                                            <td className="px-4 py-3.5 text-muted-foreground">{s.admin?.name}</td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {salaries.data.length > 0 && <Pagination links={salaries.links} />}
            </PageContainer>
        </>
    );
}