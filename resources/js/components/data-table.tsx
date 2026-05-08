import { Gamepad2 } from 'lucide-react';
import { StatusBadge } from './status-badge';

interface Column<T> {
    key: string;
    label: string;
    render?: (row: T) => React.ReactNode;
    className?: string;
}

interface DataTableProps<T extends { id: number }> {
    columns: Column<T>[];
    data: T[];
    emptyMessage?: string;
    emptyIcon?: React.ReactNode;
    onRowClick?: (row: T) => void;
    className?: string;
}

export function DataTable<T extends { id: number }>({
    columns,
    data,
    emptyMessage = 'Tidak ada data',
    emptyIcon,
    onRowClick,
    className = '',
}: DataTableProps<T>) {
    return (
        <div className={['rounded-xl border border-sidebar-border bg-card overflow-hidden', className].join(' ')}>
            <div className="overflow-x-auto">
                <table className="w-full min-w-[600px]">
                    <thead>
                        <tr className="border-b border-sidebar-border bg-gradient-to-r from-purple-900/30 to-cyan-900/20">
                            {columns.map((col) => (
                                <th
                                    key={col.key}
                                    className={[
                                        'whitespace-nowrap px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground',
                                        col.className ?? '',
                                    ].filter(Boolean).join(' ')}
                                >
                                    {col.label}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {data.length === 0 ? (
                            <tr>
                                <td
                                    colSpan={columns.length}
                                    className="px-8 py-16 text-center"
                                >
                                    <div className="flex flex-col items-center gap-3">
                                        {emptyIcon ?? (
                                            <div className="rounded-full bg-muted p-4">
                                                <Gamepad2 className="size-8 text-muted-foreground" />
                                            </div>
                                        )}
                                        <p className="text-muted-foreground">{emptyMessage}</p>
                                    </div>
                                </td>
                            </tr>
                        ) : (
                            data.map((row, idx) => (
                                <tr
                                    key={row.id}
                                    onClick={() => onRowClick?.(row)}
                                    className={[
                                        'border-b border-sidebar-border/50 text-sm transition-colors duration-150',
                                        'hover:bg-purple-500/5',
                                        idx % 2 === 0 ? 'bg-card' : 'bg-muted/5',
                                        onRowClick ? 'cursor-pointer' : '',
                                    ].filter(Boolean).join(' ')}
                                >
                                    {columns.map((col) => (
                                        <td
                                            key={col.key}
                                            className={[
                                                'px-4 py-3',
                                                col.className ?? '',
                                            ].filter(Boolean).join(' ')}
                                        >
                                            {col.render
                                                ? col.render(row)
                                                : String((row as Record<string, unknown>)[col.key] ?? '')}
                                        </td>
                                    ))}
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
