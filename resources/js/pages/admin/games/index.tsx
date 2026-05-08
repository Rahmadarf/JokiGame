import { Form, Head, usePage } from '@inertiajs/react';
import { Link } from '@inertiajs/react';
import { Gamepad2, Plus, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { PageContainer } from '@/components/page-container';

type GameItem = {
    id: number;
    name: string;
    slug: string;
    icon: string | null;
    is_active: boolean;
};

type GamesPageProps = {
    games: { data: GameItem[]; links: any[] };
    filters: { search?: string };
};

export default function AdminGamesIndex() {
    const { games, filters } = usePage<GamesPageProps>().props;

    return (
        <>
            <Head title="Games" />
            <PageContainer
                title="Games"
                subtitle="Kelola game yang tersedia untuk joki"
            >
                {/* Search */}
                <form method="get" className="flex gap-2">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                        <Input name="search" placeholder="Cari game..." defaultValue={filters.search} className="pl-10" />
                    </div>
                    <Button type="submit" variant="secondary">Search</Button>
                </form>

                {/* Add Game Form */}
                <Form
                    method="post"
                    action="/admin/games"
                    className="rounded-xl border border-sidebar-border bg-gradient-to-r from-cyan-900/20 to-purple-900/20 p-5"
                >
                    <p className="mb-3 text-xs font-bold uppercase tracking-widest text-cyan-400/70">Tambah Game Baru</p>
                    <div className="flex flex-wrap items-end gap-3">
                        <Input name="name" placeholder="Nama game (contoh: Mobile Legends)" required className="max-w-xs" />
                        <Input name="icon" placeholder="Icon URL (opsional)" className="max-w-xs" />
                        <Input name="description" placeholder="Deskripsi (opsional)" className="flex-1" />
                        <Button type="submit" className="bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-500 hover:to-purple-500">
                            <Plus className="mr-2 size-4" /> Add Game
                        </Button>
                    </div>
                </Form>

                {/* Table */}
                <div className="rounded-xl border border-sidebar-border bg-card overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[400px]">
                            <thead>
                                <tr className="border-b border-sidebar-border bg-gradient-to-r from-cyan-900/30 to-purple-900/20">
                                    <th className="whitespace-nowrap px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Nama</th>
                                    <th className="whitespace-nowrap px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Slug</th>
                                    <th className="whitespace-nowrap px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Status</th>
                                    <th className="whitespace-nowrap px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {games.data.length === 0 ? (
                                    <tr>
                                        <td colSpan={4} className="px-8 py-16 text-center">
                                            <div className="flex flex-col items-center gap-3">
                                                <div className="rounded-full bg-muted p-4">
                                                    <Gamepad2 className="size-8 text-muted-foreground" />
                                                </div>
                                                <p className="text-muted-foreground">Tidak ada game</p>
                                            </div>
                                        </td>
                                    </tr>
                                ) : (
                                    games.data.map((game) => (
                                        <tr
                                            key={game.id}
                                            className="border-b border-sidebar-border/50 text-sm transition-colors hover:bg-cyan-500/5"
                                        >
                                            <td className="px-4 py-3.5 font-medium">{game.name}</td>
                                            <td className="px-4 py-3.5 font-mono text-xs text-muted-foreground">{game.slug}</td>
                                            <td className="px-4 py-3.5">
                                                <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${game.is_active ? 'bg-green-500/20 text-green-400' : 'bg-gray-500/20 text-gray-400'}`}>
                                                    {game.is_active ? 'Active' : 'Inactive'}
                                                </span>
                                            </td>
                                            <td className="px-4 py-3.5">
                                                <Button asChild size="sm" variant="ghost" className="text-cyan-400 hover:text-cyan-300 hover:bg-cyan-500/10">
                                                    <Link href={`/admin/games/${game.id}/edit`}>Edit</Link>
                                                </Button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </PageContainer>
        </>
    );
}