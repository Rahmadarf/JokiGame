import { Head, usePage } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { StatusBadge } from '@/components/status-badge';
import { PageContainer } from '@/components/page-container';
import type { PageProps } from '@inertiajs/core';

type Worker = {
    id: number;
    phone: string | null;
    bio: string | null;
    balance: string;
    status: string;
    games: { id: number; name: string }[];
    user: { id: number; name: string; email: string };
};

type PagePropsType = { worker: Worker };

function formatRupiah(value: number): string {
    return `Rp ${value.toLocaleString('id-ID')}`;
}

export default function AdminWorkerShow() {
    const { worker } = usePage<PagePropsType>().props;

    return (
        <>
            <Head title={`Worker - ${worker.user.name}`} />
            <PageContainer
                title={worker.user.name}
                subtitle={worker.user.email}
                actions={
                    <Button asChild variant="outline" className="border-purple-500/30">
                        <a href="/admin/workers">← Kembali</a>
                    </Button>
                }
            >
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                    {/* Info Card */}
                    <div className="rounded-xl border border-sidebar-border bg-gradient-to-br from-purple-900/20 to-cyan-900/20 p-6">
                        <h2 className="mb-4 flex items-center gap-2 font-semibold text-purple-400">Informasi Worker</h2>
                        <div className="space-y-3 text-sm">
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Status:</span>
                                <StatusBadge status={worker.status} size="sm" />
                            </div>
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Phone:</span>
                                <span>{worker.phone ?? '-'}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-muted-foreground">Balance:</span>
                                <span className="font-bold text-green-400">{formatRupiah(Number(worker.balance))}</span>
                            </div>
                            {worker.bio && (
                                <div className="flex flex-col gap-1">
                                    <span className="text-muted-foreground">Bio:</span>
                                    <span>{worker.bio}</span>
                                </div>
                            )}
                        </div>
                        <div className="mt-6 flex gap-3">
                            <Button asChild className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500">
                                <a href={`/admin/workers/${worker.id}/edit`}>Edit Worker</a>
                            </Button>
                        </div>
                    </div>

                    {/* Games Card */}
                    <div className="rounded-xl border border-sidebar-border bg-card p-6">
                        <h2 className="mb-4 flex items-center gap-2 font-semibold text-cyan-400">Games yang Dilayani</h2>
                        <div className="flex flex-wrap gap-2">
                            {worker.games?.length > 0 ? (
                                worker.games.map((g) => (
                                    <span
                                        key={g.id}
                                        className="inline-flex items-center rounded-full bg-cyan-500/20 px-3 py-1 text-sm text-cyan-400"
                                    >
                                        {g.name}
                                    </span>
                                ))
                            ) : (
                                <span className="text-muted-foreground text-sm">Belum ada game</span>
                            )}
                        </div>
                    </div>
                </div>
            </PageContainer>
        </>
    );
}