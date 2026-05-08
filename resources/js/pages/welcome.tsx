import { Head, Link } from '@inertiajs/react';
import { login } from '@/routes';

export default function Welcome({
    canRegister = true,
}: {
    canRegister?: boolean;
}) {
    return (
        <>
            <Head title="Joki Game - Monitoring Platform" />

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

                        <h2 className="mb-1 text-center text-2xl font-bold text-white">Welcome Back!</h2>
                        <p className="mb-8 text-center text-sm text-white/40">
                            Kelola pesanan joki game dengan mudah dan efisien
                        </p>

                        {/* Feature tiles */}
                        <div className="mb-8 grid grid-cols-3 gap-3">
                            {[
                                {
                                    bg: 'bg-purple-500/20',
                                    iconColor: 'text-violet-300',
                                    icon: (
                                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                            <rect x="2" y="6" width="20" height="12" rx="3" />
                                            <path d="M8 12h2m2 0h2M12 10v4" />
                                        </svg>
                                    ),
                                    label: 'ML, PUBG, FF',
                                },
                                {
                                    bg: 'bg-cyan-500/15',
                                    iconColor: 'text-cyan-300',
                                    icon: (
                                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                            <circle cx="12" cy="12" r="10" />
                                            <path d="M12 6v6l3 3" />
                                        </svg>
                                    ),
                                    label: 'Komisi Otomatis',
                                },
                                {
                                    bg: 'bg-emerald-500/15',
                                    iconColor: 'text-emerald-300',
                                    icon: (
                                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                            <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                                        </svg>
                                    ),
                                    label: 'Dashboard Real-time',
                                },
                            ].map((f) => (
                                <div
                                    key={f.label}
                                    className="flex flex-col items-center gap-2 rounded-xl border border-white/[0.07] bg-white/[0.04] p-3 text-center"
                                >
                                    <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${f.bg} ${f.iconColor}`}>
                                        {f.icon}
                                    </div>
                                    <span className="text-[11px] font-semibold leading-snug text-white/35">
                                        {f.label}
                                    </span>
                                </div>
                            ))}
                        </div>

                        {/* CTA */}
                        <Link
                            href={login()}
                            className="relative block w-full overflow-hidden rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 py-3.5 text-center text-sm font-bold text-white shadow-lg shadow-purple-500/30 transition-all hover:opacity-90 hover:shadow-purple-500/50 active:scale-[0.99]"
                        >
                            <span className="relative z-10">Login Sekarang</span>
                            <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent" />
                        </Link>

                        {canRegister && (
                            <>
                                <div className="my-5 flex items-center gap-3">
                                    <div className="h-px flex-1 bg-white/[0.08]" />
                                    <span className="text-xs text-white/20">atau</span>
                                    <div className="h-px flex-1 bg-white/[0.08]" />
                                </div>
                                <p className="text-center text-sm text-white/30">
                                    Belum punya akun?{' '}
                                    <Link href="/register" className="font-semibold text-cyan-400 hover:text-cyan-300">
                                        Hubungi Admin
                                    </Link>
                                </p>
                            </>
                        )}
                    </div>

                    <p className="mt-8 text-center text-xs text-white/15">
                        &copy; {new Date().getFullYear()} JokiGame. All rights reserved.
                    </p>
                </div>
            </div>
        </>
    );
}