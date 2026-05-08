import { Form, Head, usePage } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import InputError from '@/components/input-error';
import { PageContainer } from '@/components/page-container';

type Worker = {
    id: number;
    user: { id: number; name: string; email: string };
    phone: string | null;
    bio: string | null;
    status: string;
    games: { id: number; name: string }[];
};

type PageProps = { worker: Worker };

export default function AdminWorkersEdit() {
    const { worker } = usePage<PageProps>().props;
    const { errors } = usePage().props;

    return (
        <>
            <Head title="Edit Worker" />
            <PageContainer
                title="Edit Worker"
                subtitle={`Edit data worker - ${worker.user.name}`}
            >
                <div className="rounded-xl border border-sidebar-border bg-gradient-to-br from-purple-900/20 to-cyan-900/20 p-6 max-w-xl">
                    <Form
                        method="post"
                        action={`/admin/workers/${worker.id}`}
                        className="flex flex-col gap-4"
                    >
                        <input type="hidden" name="_method" value="put" />
                        <div className="flex flex-col gap-4">
                            <div className="grid gap-2">
                                <Label htmlFor="name">Nama Lengkap</Label>
                                <Input id="name" name="name" defaultValue={worker.user.name} required />
                                <InputError message={errors.name} />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="email">Email</Label>
                                <Input id="email" name="email" type="email" defaultValue={worker.user.email} required />
                                <InputError message={errors.email} />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="password">Password Baru (kosongkan jika tidak diubah)</Label>
                                <Input id="password" name="password" type="password" placeholder="Min. 6 karakter" />
                                <InputError message={errors.password} />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="phone">Phone</Label>
                                <Input id="phone" name="phone" defaultValue={worker.phone ?? ''} placeholder="08xxxxxxxxxx" />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="bio">Bio</Label>
                                <Input id="bio" name="bio" defaultValue={worker.bio ?? ''} placeholder="Deskripsi singkat worker" />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="status">Status</Label>
                                <select
                                    name="status"
                                    defaultValue={worker.status}
                                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                                >
                                    <option value="active">Active</option>
                                    <option value="inactive">Inactive</option>
                                    <option value="suspended">Suspended</option>
                                </select>
                                <InputError message={errors.status} />
                            </div>

                            <div className="flex gap-3 pt-4">
                                <Button type="submit" className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500">
                                    Update Worker
                                </Button>
                                <Button asChild variant="outline" className="border-purple-500/30">
                                    <a href="/admin/workers">Cancel</a>
                                </Button>
                            </div>
                        </div>
                    </Form>
                </div>
            </PageContainer>
        </>
    );
}
