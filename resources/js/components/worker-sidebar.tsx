import { Link } from '@inertiajs/react';
import {
    Gamepad2,
    LayoutDashboard,
    LogOut,
    Trophy,
    User,
    Wallet,
} from 'lucide-react';
import { usePage } from '@inertiajs/react';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { useCurrentUrl } from '@/hooks/use-current-url';
import type { NavItem } from '@/types';

const workerNavItems: NavItem[] = [
    { title: 'Dashboard', href: '/worker/dashboard', icon: LayoutDashboard },
    { title: 'My Orders', href: '/worker/orders', icon: Trophy },
    { title: 'Withdrawals', href: '/worker/withdrawals', icon: Wallet },
    { title: 'Profile', href: '/worker/profile', icon: User },
];

export function WorkerSidebar() {
    const { isCurrentUrl } = useCurrentUrl();
    const { auth } = usePage().props;

    return (
        <Sidebar collapsible="icon" className="bg-sidebar border-sidebar-border">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href="/worker/dashboard" prefetch>
                                <div className="flex items-center gap-2.5">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-green-500 shadow-lg shadow-cyan-500/30">
                                        <Gamepad2 className="size-5.5 text-white" />
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-sm font-black tracking-wider text-sidebar-foreground">
                                            JOKI WORKER
                                        </span>
                                        <span className="text-[10px] font-medium uppercase tracking-widest text-sidebar-foreground/40">
                                            Earn & Play
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <SidebarGroup className="px-2 py-0">
                    <SidebarGroupLabel className="text-cyan-400/60 text-[10px] font-bold uppercase tracking-[0.2em]">
                        Menu
                    </SidebarGroupLabel>
                    <SidebarMenu>
                        {workerNavItems.map((item) => {
                            const active = isCurrentUrl(item.href);
                            return (
                                <SidebarMenuItem key={item.title}>
                                    <SidebarMenuButton
                                        asChild
                                        isActive={active}
                                        tooltip={{ children: item.title }}
                                        className={[
                                            'group relative transition-all duration-200',
                                            active
                                                ? 'bg-gradient-to-r from-cyan-600/30 to-green-600/10 text-cyan-300'
                                                : 'text-muted-foreground hover:text-sidebar-foreground hover:bg-white/5',
                                        ].join(' ')}
                                    >
                                        <Link href={item.href} prefetch>
                                            {active && (
                                                <div className="absolute left-0 top-1/2 -translate-y-1/2 h-6 w-1 rounded-r-full bg-gradient-to-b from-cyan-500 to-green-500" />
                                            )}
                                            <item.icon className={[
                                                'size-4.5 transition-all duration-200',
                                                active ? 'text-cyan-400' : '',
                                                'group-hover:text-cyan-400',
                                            ].join(' ')} />
                                            <span className={[
                                                'font-medium transition-all duration-200',
                                                active ? 'font-semibold' : '',
                                            ].join(' ')}>{item.title}</span>
                                            {active && (
                                                <span className="ml-auto size-1.5 rounded-full bg-cyan-500 animate-pulse" />
                                            )}
                                        </Link>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            );
                        })}
                    </SidebarMenu>
                </SidebarGroup>
            </SidebarContent>

            <SidebarFooter>
                <SidebarMenu>
                    {/* User info */}
                    <SidebarMenuItem>
                        <SidebarMenuButton className="flex items-center gap-2.5 py-2 text-muted-foreground hover:text-sidebar-foreground">
                            <div className="relative">
                                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-cyan-500 to-green-500 text-xs font-bold text-white">
                                    {auth?.user?.name?.charAt(0)?.toUpperCase() ?? 'W'}
                                </div>
                                {/* Online indicator */}
                                <span className="absolute -bottom-0.5 -right-0.5 size-2.5 rounded-full border-2 border-sidebar bg-green-500 animate-pulse" />
                            </div>
                            <div className="min-w-0 flex-1">
                                <p className="truncate text-sm font-medium text-sidebar-foreground">
                                    {auth?.user?.name ?? 'Worker'}
                                </p>
                                <p className="flex items-center gap-1 truncate text-xs text-green-400">
                                    <span className="size-1.5 rounded-full bg-green-400 animate-pulse" />
                                    Online
                                </p>
                            </div>
                        </SidebarMenuButton>
                    </SidebarMenuItem>

                    {/* Logout */}
                    <SidebarMenuItem>
                        <SidebarMenuButton asChild tooltip={{ children: 'Logout' }}>
                            <Link
                                method="post"
                                href="/logout"
                                as="button"
                                className="text-red-400/70 hover:text-red-400 hover:bg-red-500/10 transition-colors duration-200"
                            >
                                <LogOut className="size-4" />
                                <span className="font-medium">Logout</span>
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>

                {/* Version tag */}
                <div className="px-4 py-2">
                    <div className="rounded-lg bg-gradient-to-r from-cyan-900/40 to-green-900/20 px-3 py-1.5 text-center">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-400/60">
                            JokiGame v1.0
                        </span>
                    </div>
                </div>
            </SidebarFooter>
        </Sidebar>
    );
}
