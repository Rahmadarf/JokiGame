import { AppContent } from '@/components/app-content';
import { AppShell } from '@/components/app-shell';
import { WorkerSidebar } from '@/components/worker-sidebar';
import type { AppLayoutProps } from '@/types';

export default function WorkerLayout({
    children,
    breadcrumbs = [],
}: AppLayoutProps) {
    return (
        <AppShell variant="sidebar">
            <WorkerSidebar />
            <AppContent variant="sidebar" className="overflow-x-hidden">
                {children}
            </AppContent>
        </AppShell>
    );
}