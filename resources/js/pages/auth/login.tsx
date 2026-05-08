import { Form, Head } from '@inertiajs/react';
import { Link } from '@inertiajs/react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { store } from '@/routes/login';
import { request } from '@/routes/password';

type Props = {
    status?: string;
    canResetPassword: boolean;
    canRegister: boolean;
};

export default function Login({ status, canResetPassword, canRegister }: Props) {
    return (
        <>
            <Head title="Login - JokiGame" />

            <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-purple-950 to-slate-900 p-6">

                {/* Ambient blobs */}
                <div className="pointer-events-none fixed inset-0 overflow-hidden">
                    <div className="absolute -left-20 -top-20 h-[480px] w-[480px] rounded-full bg-purple-600/20 blur-3xl" />
                    <div className="absolute -bottom-20 -right-20 h-[420px] w-[420px] rounded-full bg-cyan-500/15 blur-3xl" />
                    <div className="absolute left-1/2 top-1/2 h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-pink-600/8 blur-3xl" />
                </div>

                {/* Grid texture */}
                <div
                    className="pointer-events-none fixed inset-0"
                    style={{
                        backgroundImage:
                            'linear-gradient(rgba(139,92,246,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(139,92,246,0.04) 1px, transparent 1px)',
                        backgroundSize: '40px 40px',
                    }}
                />

                <div className="relative z-10 w-full max-w-[420px]">

                    {/* Logo */}
                    <div className="mb-8 flex items-center justify-center gap-4">
                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-600 via-pink-500 to-cyan-500 shadow-2xl shadow-purple-500/40">
                            <svg className="h-7 w-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <circle cx="12" cy="12" r="10" />
                                <circle cx="9" cy="10" r="1" fill="white" stroke="none" />
                                <circle cx="15" cy="10" r="1" fill="white" stroke="none" />
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 15s1.5 2 3 2 3-2 3-2" />
                            </svg>
                        </div>
                        <div>
                            <h1 className="text-3xl font-black tracking-tight text-white">
                                JOKI
                                <span className="bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">
                                    GAME
                                </span>
                            </h1>
                            <p className="mt-0.5 text-[9px] font-semibold tracking-[3px] text-purple-400/60 uppercase">
                                Monitoring Platform
                            </p>
                        </div>
                    </div>

                    {/* Card */}
                    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-8 shadow-2xl backdrop-blur-xl">
                        {/* Top accent line */}
                        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-purple-400/50 to-transparent" />

                        <h2 className="mb-1 text-center text-xl font-bold text-white">Sign In</h2>
                        <p className="mb-7 text-center text-sm text-white/40">Masuk ke dashboard Anda</p>

                        {status && (
                            <div className="mb-5 rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-3 text-center text-sm font-medium text-emerald-400">
                                {status}
                            </div>
                        )}

                        <Form
                            {...store.form()}
                            resetOnSuccess={['password']}
                            className="flex flex-col gap-0"
                        >
                            {({ processing, errors }) => (
                                <>
                                    {/* Email */}
                                    <div className="mb-4 grid gap-2">
                                        <Label
                                            htmlFor="email"
                                            className="text-xs font-semibold tracking-wide text-white/50"
                                        >
                                            Email Address
                                        </Label>
                                        <Input
                                            id="email"
                                            type="email"
                                            name="email"
                                            required
                                            autoFocus
                                            tabIndex={1}
                                            autoComplete="email"
                                            placeholder="admin@jokigame.test"
                                            className="h-12 rounded-xl border-white/10 bg-white/5 text-white placeholder:text-white/20 focus:border-purple-400/60 focus:bg-purple-500/[0.06] focus:ring-0"
                                        />
                                        <InputError message={errors.email} />
                                    </div>

                                    {/* Password */}
                                    <div className="mb-3 grid gap-2">
                                        <Label
                                            htmlFor="password"
                                            className="text-xs font-semibold tracking-wide text-white/50"
                                        >
                                            Password
                                        </Label>
                                        <Input
                                            id="password"
                                            name="password"
                                            type="password"
                                            required
                                            tabIndex={2}
                                            autoComplete="current-password"
                                            placeholder="••••••••"
                                            className="h-12 rounded-xl border-white/10 bg-white/5 text-white placeholder:text-white/20 focus:border-purple-400/60 focus:bg-purple-500/[0.06] focus:ring-0"
                                        />
                                        <InputError message={errors.password} />
                                    </div>

                                    {/* Forgot */}
                                    {canResetPassword && (
                                        <div className="mb-5 text-right">
                                            <Link
                                                href={request()}
                                                className="text-xs font-medium text-cyan-400 hover:text-cyan-300"
                                            >
                                                Lupa password?
                                            </Link>
                                        </div>
                                    )}

                                    {/* Submit */}
                                    <Button
                                        type="submit"
                                        tabIndex={3}
                                        disabled={processing}
                                        className="relative h-12 w-full overflow-hidden rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 text-sm font-bold text-white shadow-lg shadow-purple-500/30 transition-all hover:opacity-90 hover:shadow-purple-500/50 active:scale-[0.99] disabled:opacity-60"
                                    >
                                        <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent" />
                                        <span className="relative z-10 flex items-center justify-center gap-2">
                                            {processing && <Spinner className="h-4 w-4" />}
                                            Login
                                        </span>
                                    </Button>
                                </>
                            )}
                        </Form>

                        {/* Demo credentials */}
                        <div className="mt-5 rounded-xl border border-purple-400/15 bg-purple-500/[0.07] px-4 py-3">
                            <p className="mb-1 text-[10px] font-semibold uppercase tracking-widest text-purple-400/50">
                                Demo Login
                            </p>
                            <p className="text-xs text-white/30">
                                <span className="font-semibold text-purple-300/60">Admin:</span>{' '}
                                admin@jokigame.test / password
                            </p>
                        </div>
                    </div>

                    {/* Back */}
                    <div className="mt-5 text-center">
                        <Link href="/" className="text-xs text-white/20 hover:text-white/40 transition-colors">
                            ← Back to Home
                        </Link>
                    </div>
                </div>
            </div>
        </>
    );
}