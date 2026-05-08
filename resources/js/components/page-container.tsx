interface PageContainerProps {
    title: string;
    subtitle?: string;
    actions?: React.ReactNode;
    children: React.ReactNode;
    className?: string;
}

export function PageContainer({
    title,
    subtitle,
    actions,
    children,
    className = '',
}: PageContainerProps) {
    return (
        <div className={['flex flex-col gap-6 p-6', className].join(' ')}>
            {/* Header */}
            <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between animate-fade-in-up">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
                    {subtitle && (
                        <p className="mt-0.5 text-sm text-muted-foreground">{subtitle}</p>
                    )}
                </div>
                {actions && <div className="flex items-center gap-3">{actions}</div>}
            </div>

            {/* Content */}
            <div className="animate-fade-in-up animation-delay-100">{children}</div>
        </div>
    );
}
