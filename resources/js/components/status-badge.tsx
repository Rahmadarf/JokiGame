import { type LucideIcon } from 'lucide-react';

type StatusType =
    | 'pending'
    | 'in_progress'
    | 'completed'
    | 'cancelled'
    | 'rejected'
    | 'approved'
    | 'active'
    | 'inactive'
    | 'suspended'
    | string;

type BadgeSize = 'sm' | 'md' | 'lg';

const STATUS_CONFIG: Record<string, {
    bg: string;
    text: string;
    label: string;
    glow?: string;
    animate?: string;
}> = {
    pending: {
        bg: 'bg-yellow-500/20',
        text: 'text-yellow-400',
        label: 'Pending',
        glow: 'status-glow-pending',
    },
    in_progress: {
        bg: 'bg-blue-500/20',
        text: 'text-blue-400',
        label: 'In Progress',
        glow: 'status-glow-in-progress',
    },
    completed: {
        bg: 'bg-green-500/20',
        text: 'text-green-400',
        label: 'Completed',
        glow: 'status-glow-completed',
        animate: 'animate-glow-pulse',
    },
    approved: {
        bg: 'bg-green-500/20',
        text: 'text-green-400',
        label: 'Approved',
        glow: 'status-glow-completed',
        animate: 'animate-glow-pulse',
    },
    cancelled: {
        bg: 'bg-red-500/20',
        text: 'text-red-400',
        label: 'Cancelled',
        glow: 'status-glow-cancelled',
    },
    rejected: {
        bg: 'bg-red-500/20',
        text: 'text-red-400',
        label: 'Rejected',
        glow: 'status-glow-rejected',
    },
    active: {
        bg: 'bg-green-500/20',
        text: 'text-green-400',
        label: 'Active',
        glow: 'status-glow-completed',
        animate: 'animate-cyan-glow-pulse',
    },
    inactive: {
        bg: 'bg-gray-500/20',
        text: 'text-gray-400',
        label: 'Inactive',
    },
    suspended: {
        bg: 'bg-red-500/20',
        text: 'text-red-400',
        label: 'Suspended',
        glow: 'status-glow-rejected',
    },
};

const SIZE_CONFIG: Record<BadgeSize, string> = {
    sm: 'px-2 py-0.5 text-[10px]',
    md: 'px-2.5 py-0.5 text-xs',
    lg: 'px-3 py-1 text-sm',
};

function formatLabel(status: string): string {
    if (STATUS_CONFIG[status]) return STATUS_CONFIG[status].label;
    return status.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}

interface StatusBadgeProps {
    status: StatusType;
    size?: BadgeSize;
    className?: string;
}

export function StatusBadge({ status, size = 'md', className = '' }: StatusBadgeProps) {
    const config = STATUS_CONFIG[status] ?? {
        bg: 'bg-gray-500/20',
        text: 'text-gray-400',
        label: formatLabel(status),
    };

    return (
        <span
            className={[
                'inline-flex items-center rounded-full font-semibold capitalize',
                config.bg,
                config.text,
                SIZE_CONFIG[size],
                config.glow,
                config.animate,
                className,
            ].filter(Boolean).join(' ')}
        >
            {config.label}
        </span>
    );
}
