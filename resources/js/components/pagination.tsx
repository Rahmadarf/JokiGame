import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react';
import { Button } from './ui/button';

interface PaginationLink {
    url: string | null;
    label: string;
    active: boolean;
}

interface PaginationProps {
    links: PaginationLink[];
    className?: string;
}

function getPageNum(label: string): number | null {
    const match = label.match(/\d+/);
    return match ? parseInt(match[0]) : null;
}

export function Pagination({ links, className = '' }: PaginationProps) {
    if (!links || links.length <= 3) return null;

    const filtered = links.filter((l) => l.url !== null || l.label.includes('pagination'));

    return (
        <div className={['flex items-center justify-center gap-1 py-4', className].join(' ')}>
            {filtered.map((link, idx) => {
                const isPrev = link.label.includes('Previous') || link.label === '&laquo; Previous';
                const isNext = link.label.includes('Next') || link.label === 'Next &raquo;';
                const isFirst = link.label === '&laquo;';
                const isLast = link.label === '&raquo;';
                const isActive = link.active;

                if (!link.url && !isActive) return null;

                return (
                    <Button
                        key={idx}
                        variant={isActive ? 'default' : 'ghost'}
                        size="sm"
                        disabled={!link.url}
                        onClick={() => link.url && window.location.assign(link.url)}
                        className={[
                            'h-8 min-w-8 px-2 transition-all duration-200',
                            isActive
                                ? 'bg-gradient-to-r from-purple-600 to-cyan-600 text-white shadow-md hover:scale-105'
                                : 'text-muted-foreground hover:text-foreground',
                        ].join(' ')}
                    >
                        {isFirst && <ChevronsLeft className="size-3.5" />}
                        {isPrev && <ChevronLeft className="size-3.5" />}
                        {getPageNum(link.label) ?? (isNext ? 'Next' : isPrev ? 'Prev' : link.label)}
                        {isLast && <ChevronsRight className="size-3.5" />}
                        {isNext && <ChevronRight className="size-3.5" />}
                    </Button>
                );
            })}
        </div>
    );
}
