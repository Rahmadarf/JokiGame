import { Head, usePage } from '@inertiajs/react';
import { Form } from '@inertiajs/react';
import { User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import InputError from '@/components/input-error';
import { PageContainer } from '@/components/page-container';
import type { PageProps } from '@inertiajs/core';

type WorkerProfile = {
    id: number;
    phone: string | null;
    bio: string | null;
    balance: string;
    status: string;
    games: { id: number; name: string }[];
    user: {
        id: number;
        name: string;
        email: string;
        phone: string | null;
    };
};

type WorkerProfileProps = PageProps<{ worker: WorkerProfile }>;

function formatRupiah(value: number): string {
    return `Rp ${value.toLocaleString('id-ID')}`;
}

export default function WorkerProfile() {
    const { worker } = usePage<WorkerProfileProps>().props;

    return (
        <>
            <Head title="Profile" />
            <PageContainer
                title="My Profile"
                subtitle="Kelola informasi profile Anda"
            >
                {/* Balance Info */}
                <div className="rounded-xl border border-sidebar-border bg-gradient-to-br from-green-900/20 to-cyan-900/20 p-5">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-muted-foreground">Saldo Saya</p>
                            <p className="text-2xl font-bold text-green-400">
                                {formatRupiah(Number(worker?.balance ?? 0))}
                            </p>
                        </div>
                        <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${
                            worker?.status === 'active'
                                ? 'bg-green-500/20 text-green-400'
                                : 'bg-gray-500/20 text-gray-400'
                        }`}>
                            {worker?.status ?? 'unknown'}
                        </span>
                    </div>
                </div>

                {/* Profile Form */}
                <div className="rounded-xl border border-sidebar-border bg-card p-6 max-w-xl">
                    <h2 className="mb-4 flex items-center gap-2 font-semibold">
                        <User className="size-4 text-cyan-400" />
                        Informasi Profile
                    </h2>
                    <Form
                        method="post"
                        action="/worker/profile"
                        className="flex flex-col gap-4"
                    >
                        <div className="grid gap-2">
                            <Label htmlFor="name">Nama</Label>
                            <Input id="name" name="name" defaultValue={worker?.user?.name} required />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="email">Email</Label>
                            <Input id="email" name="email" type="email" defaultValue={worker?.user?.email} required />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="phone">Phone</Label>
                            <Input id="phone" name="phone" defaultValue={worker?.phone ?? worker?.user?.phone ?? ''} placeholder="08xxxxxxxxxx" />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="bio">Bio</Label>
                            <Input id="bio" name="bio" defaultValue={worker?.bio ?? ''} placeholder="Deskripsi singkat tentang diri Anda" />
                        </div>
                        <div className="grid gap-2">
                            <Label>Games</Label>
                            <div className="flex flex-wrap gap-2">
                                {worker?.games?.map((g) => (
                                    <span
                                        key={g.id}
                                        className="inline-flex items-center rounded-full bg-cyan-500/20 px-3 py-1 text-sm text-cyan-400"
                                    >
                                        {g.name}
                                    </span>
                                )) ?? <span className="text-muted-foreground">Belum ada game</span>}
                            </div>
                        </div>
                        <Button
                            type="submit"
                            className="w-fit bg-gradient-to-r from-cyan-600 to-green-600 hover:from-cyan-500 hover:to-green-500"
                        >
                            Save Changes
                        </Button>
                    </Form>
                </div>

                {/* Password Form */}
                <div className="rounded-xl border border-sidebar-border bg-card p-6 max-w-xl">
                    <h2 className="mb-4 font-semibold">Ganti Password</h2>
                    <Form
                        method="post"
                        action="/worker/profile/password"
                        className="flex flex-col gap-4"
                    >
                        <div className="grid gap-2">
                            <Label htmlFor="current_password">Password Saat Ini</Label>
                            <Input id="current_password" name="current_password" type="password" required />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="password">Password Baru</Label>
                            <Input id="password" name="password" type="password" required />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="password_confirmation">Konfirmasi Password</Label>
                            <Input id="password_confirmation" name="password_confirmation" type="password" required />
                        </div>
                        <Button type="submit" variant="outline" className="w-fit border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10">
                            Update Password
                        </Button>
                    </Form>
                </div>
            </PageContainer>
        </>
    );
}