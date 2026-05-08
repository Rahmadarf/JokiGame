import { Head, usePage } from '@inertiajs/react';
import { Link } from '@inertiajs/react';
import { Gamepad2, Plus, Search } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { StatusBadge } from '@/components/status-badge';
import { PageContainer } from '@/components/page-container';
import { Pagination } from '@/components/pagination';

type WorkerItem = {
    id: number;
    user: { name: string; email: string };
    phone: string | null;
    balance: string;
    status: string;
    games: { id: number; name: string }[];
};

type WorkersPageProps = {
    workers: { data: WorkerItem[]; current_page: number; last_page: number; links: any[] };
    filters: { search?: string; status?: string };
};

function formatRupiah(value: number): string {
    return `Rp ${value.toLocaleString('id-ID')}`;
}

export default function AdminWorkersIndex() {
    const { workers, filters } = usePage<WorkersPageProps>().props;
    const [search, setSearch] = useState(filters.search || '');

    return (
        <>
            <Head title="Workers" />
            <PageContainer
                title="Workers"
                subtitle="Kelola semua worker joki"
                actions={
                    <Button asChild className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500">
                        <Link href="/admin/workers/create">
                            <Plus className="mr-2 size-4" /> Add Worker
                        </Link>
                    </Button>
                }
            >
                {/* Search */}
                <form method="get" className="flex gap-2">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                            name="search"
                            placeholder="Cari worker..."
                            defaultValue={filters.search}
                            className="pl-10"
                        />
                    </div>
                    <Button type="submit" variant="secondary">Search</Button>
                </form>

                {/* Table */}
                <div className="rounded-xl border border-sidebar-border bg-card overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[600px]">
                            <thead>
                                <tr className="border-b border-sidebar-border bg-gradient-to-r from-purple-900/30 to-cyan-900/20">
                                    <th className="whitespace-nowrap px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Nama</th>
                                    <th className="whitespace-nowrap px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Email</th>
                                    <th className="whitespace-nowrap px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Phone</th>
                                    <th className="whitespace-nowrap px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Games</th>
                                    <th className="whitespace-nowrap px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Balance</th>
                                    <th className="whitespace-nowrap px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Status</th>
                                    <th className="whitespace-nowrap px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {workers.data.length === 0 ? (
                                    <tr>
                                        <td colSpan={7} className="px-8 py-16 text-center">
                                            <div className="flex flex-col items-center gap-3">
                                                <div className="rounded-full bg-muted p-4">
                                                    <Gamepad2 className="size-8 text-muted-foreground" />
                                                </div>
                                                <p className="text-muted-foreground">Tidak ada worker</p>
                                            </div>
                                        </td>
                                    </tr>
                                ) : (
                                    workers.data.map((worker) => (
                                        <tr
                                            key={worker.id}
                                            className="border-b border-sidebar-border/50 text-sm transition-colors hover:bg-purple-500/5"
                                        >
                                            <td className="px-4 py-3.5 font-medium">{worker.user?.name ?? '-'}</td>
                                            <td className="px-4 py-3.5 text-muted-foreground">{worker.user?.email}</td>
                                            <td className="px-4 py-3.5">{worker.phone ?? '-'}</td>
                                            <td className="px-4 py-3.5">
                                                <div className="flex flex-wrap gap-1">
                                                    {worker.games?.map((g) => (
                                                        <Badge key={g.id} variant="secondary" className="text-xs">{g.name}</Badge>
                                                    )) ?? '-'}
                                                </div>
                                            </td>
                                            <td className="px-4 py-3.5 font-semibold text-green-400">
                                                {formatRupiah(Number(worker.balance))}
                                            </td>
                                            <td className="px-4 py-3.5">
                                                <StatusBadge status={worker.status} size="sm" />
                                            </td>
                                            <td className="px-4 py-3.5">
                                                <div className="flex gap-2">
                                                    <Button asChild size="sm" variant="ghost" className="text-purple-400 hover:text-purple-300 hover:bg-purple-500/10">
                                                        <Link href={`/admin/workers/${worker.id}/edit`}>Edit</Link>
                                                    </Button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Pagination */}
                {workers.data.length > 0 && <Pagination links={workers.links} />}
            </PageContainer>
        </>
    );
}