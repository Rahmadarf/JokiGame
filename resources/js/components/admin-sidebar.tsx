import { Link } from '@inertiajs/react';
import {
    Gamepad2,
    LayoutDashboard,
    LogOut,
    Settings,
    Trophy,
    Users,
    Wallet,
} from 'lucide-react';
import { usePage } from '@inertiajs/react';
import AppLogoIcon from '@/components/app-logo-icon';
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

const adminNavItems: NavItem[] = [
    { title: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
    { title: 'Workers', href: '/admin/workers', icon: Users },
    { title: 'Orders', href: '/admin/orders', icon: Trophy },
    { title: 'Games', href: '/admin/games', icon: Gamepad2 },
    { title: 'Withdrawals', href: '/admin/withdrawals', icon: Wallet },
    { title: 'Salaries', href: '/admin/salaries', icon: Settings },
];

export function AdminSidebar() {
    const { isCurrentUrl } = useCurrentUrl();
    const { auth } = usePage().props;

    return (
        <Sidebar collapsible="icon" className="bg-sidebar border-sidebar-border">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href="/admin/dashboard" prefetch>
                                <div className="flex items-center gap-2.5">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-purple-600 to-cyan-500 shadow-lg shadow-purple-500/30">
                                        <AppLogoIcon className="size-5.5 text-white" />
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-sm font-black tracking-wider text-sidebar-foreground">
                                            JOKI ADMIN
                                        </span>
                                        <span className="text-[10px] font-medium uppercase tracking-widest text-sidebar-foreground/40">
                                            Panel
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
                    <SidebarGroupLabel className="text-purple-400/60 text-[10px] font-bold uppercase tracking-[0.2em]">
                        Menu
                    </SidebarGroupLabel>
                    <SidebarMenu>
                        {adminNavItems.map((item) => {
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
                                                ? 'bg-gradient-to-r from-purple-600/30 to-cyan-600/10 text-purple-300'
                                                : 'text-muted-foreground hover:text-sidebar-foreground hover:bg-white/5',
                                        ].join(' ')}
                                    >
                                        <Link href={item.href} prefetch>
                                            {active && (
                                                <div className="absolute left-0 top-1/2 -translate-y-1/2 h-6 w-1 rounded-r-full bg-gradient-to-b from-purple-500 to-cyan-500" />
                                            )}
                                            <item.icon className={[
                                                'size-4.5 transition-all duration-200',
                                                active ? 'text-purple-400' : '',
                                                'group-hover:text-purple-400',
                                            ].join(' ')} />
                                            <span className={[
                                                'font-medium transition-all duration-200',
                                                active ? 'font-semibold' : '',
                                            ].join(' ')}>{item.title}</span>
                                            {active && (
                                                <span className="ml-auto size-1.5 rounded-full bg-purple-500 animate-pulse" />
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
                        <SidebarMenuButton
                            className="flex items-center gap-2.5 py-2 text-muted-foreground hover:text-sidebar-foreground"
                        >
                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-purple-600 to-pink-500 text-xs font-bold text-white">
                                {auth?.user?.name?.charAt(0)?.toUpperCase() ?? 'A'}
                            </div>
                            <div className="min-w-0 flex-1">
                                <p className="truncate text-sm font-medium text-sidebar-foreground">
                                    {auth?.user?.name ?? 'Admin'}
                                </p>
                                <p className="truncate text-xs text-muted-foreground">
                                    Administrator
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
                    <div className="rounded-lg bg-gradient-to-r from-purple-900/40 to-cyan-900/20 px-3 py-1.5 text-center">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-purple-400/60">
                            JokiGame v1.0
                        </span>
                    </div>
                </div>
            </SidebarFooter>
        </Sidebar>
    );
}
