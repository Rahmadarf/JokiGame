import { Form, Head, usePage } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import InputError from '@/components/input-error';
import { PageContainer } from '@/components/page-container';

export default function AdminGamesCreate() {
    const { errors } = usePage().props;

    return (
        <>
            <Head title="Add Game" />
            <PageContainer
                title="Add New Game"
                subtitle="Tambah game baru untuk platform joki"
            >
                <div className="rounded-xl border border-sidebar-border bg-gradient-to-br from-cyan-900/20 to-purple-900/20 p-6 max-w-xl">
                    <Form
                        method="post"
                        action="/admin/games"
                        className="flex flex-col gap-4"
                    >
                        <div className="flex flex-col gap-4">
                            <div className="grid gap-2">
                                <Label htmlFor="name">Nama Game</Label>
                                <Input id="name" name="name" required placeholder="Contoh: Mobile Legends" />
                                <InputError message={errors.name} />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="icon">Icon URL (opsional)</Label>
                                <Input id="icon" name="icon" placeholder="https://example.com/icon.png" />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="description">Deskripsi (opsional)</Label>
                                <Input id="description" name="description" placeholder="Deskripsi singkat game" />
                            </div>

                            <div className="flex gap-3 pt-4">
                                <Button type="submit" className="bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-500 hover:to-purple-500">
                                    Save Game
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
