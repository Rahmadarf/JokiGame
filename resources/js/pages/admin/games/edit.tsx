import { Form, Head, usePage } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import InputError from '@/components/input-error';
import { PageContainer } from '@/components/page-container';

type Game = {
    id: number;
    name: string;
    slug: string;
    icon: string | null;
    description: string | null;
    is_active: number;
};

type PageProps = { game: Game };

export default function AdminGamesEdit() {
    const { game } = usePage<PageProps>().props;
    const { errors } = usePage().props;

    return (
        <>
            <Head title="Edit Game" />
            <PageContainer
                title="Edit Game"
                subtitle={`Edit game - ${game.name}`}
            >
                <div className="rounded-xl border border-sidebar-border bg-gradient-to-br from-cyan-900/20 to-purple-900/20 p-6 max-w-xl">
                    <Form
                        method="post"
                        action={`/admin/games/${game.id}`}
                        className="flex flex-col gap-4"
                    >
                        <input type="hidden" name="_method" value="put" />
                        <div className="flex flex-col gap-4">
                            <div className="grid gap-2">
                                <Label htmlFor="name">Nama Game</Label>
                                <Input id="name" name="name" defaultValue={game.name} required placeholder="Nama game" />
                                <InputError message={errors.name} />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="icon">Icon URL (opsional)</Label>
                                <Input id="icon" name="icon" defaultValue={game.icon ?? ''} placeholder="https://..." />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="description">Deskripsi (opsional)</Label>
                                <Input id="description" name="description" defaultValue={game.description ?? ''} placeholder="Deskripsi singkat" />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="is_active">Status</Label>
                                <select
                                    name="is_active"
                                    defaultValue={String(game.is_active)}
                                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                                >
                                    <option value="1">Active</option>
                                    <option value="0">Inactive</option>
                                </select>
                            </div>

                            <div className="flex gap-3 pt-4">
                                <Button
                                    type="submit"
                                    className="bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-500 hover:to-purple-500"
                                >
                                    Update Game
                                </Button>
                                <Button asChild variant="outline" className="border-cyan-500/30">
                                    <a href="/admin/games">Cancel</a>
                                </Button>
                            </div>
                        </div>
                    </Form>
                </div>
            </PageContainer>
        </>
    );
}