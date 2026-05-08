import { Form, Head, usePage } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import InputError from '@/components/input-error';
import { PageContainer } from '@/components/page-container';

export default function AdminWorkersCreate() {
    const { errors } = usePage().props;

    return (
        <>
            <Head title="Add Worker" />
            <PageContainer
                title="Add New Worker"
                subtitle="Tambah worker baru untuk platform joki"
            >
                <div className="rounded-xl border border-sidebar-border bg-gradient-to-br from-purple-900/20 to-cyan-900/20 p-6 max-w-xl">
                    <Form
                        method="post"
                        action="/admin/workers"
                        className="flex flex-col gap-4"
                    >
                        <div className="flex flex-col gap-4">
                            <div className="grid gap-2">
                                <Label htmlFor="name">Nama Lengkap</Label>
                                <Input id="name" name="name" required placeholder="John Doe" />
                                <InputError message={errors.name} />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="email">Email</Label>
                                <Input id="email" name="email" type="email" required placeholder="worker@example.com" />
                                <InputError message={errors.email} />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="password">Password</Label>
                                <Input id="password" name="password" type="password" required placeholder="Min. 6 karakter" />
                                <InputError message={errors.password} />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="phone">Phone (opsional)</Label>
                                <Input id="phone" name="phone" placeholder="08xxxxxxxxxx" />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="bio">Bio (opsional)</Label>
                                <Input id="bio" name="bio" placeholder="Deskripsi singkat worker" />
                            </div>

                            <div className="flex gap-3 pt-4">
                                <Button type="submit" className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500">
                                    Save Worker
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