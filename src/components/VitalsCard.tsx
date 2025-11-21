import React from 'react';
import { ArrowUp, ArrowDown, Minus } from 'lucide-react';
import clsx from 'clsx';

interface VitalsCardProps {
    title: string;
    value: string | number;
    unit: string;
    trend?: 'up' | 'down' | 'stable';
    trendValue?: string;
    status?: 'normal' | 'warning' | 'critical';
    date: string;
    icon: React.ElementType;
}

export const VitalsCard: React.FC<VitalsCardProps> = ({
    title,
    value,
    unit,
    trend,
    trendValue,
    status = 'normal',
    date,
    icon: Icon,
}) => {
    const statusColors = {
        normal: 'text-text-primary',
        warning: 'text-warning',
        critical: 'text-danger',
    };

    const trendColors = {
        up: 'text-danger', // Usually bad for vitals like BP/HR, context dependent but simplifying
        down: 'text-secondary', // Usually good
        stable: 'text-text-secondary',
    };

    return (
        <div className="card flex flex-col gap-4">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-text-secondary">
                    <Icon size={18} />
                    <span className="text-sm font-medium">{title}</span>
                </div>
                {trend && (
                    <div className={clsx("flex items-center text-xs font-medium bg-background px-2 py-1 rounded-full", trendColors[trend])}>
                        {trend === 'up' && <ArrowUp size={12} className="mr-1" />}
                        {trend === 'down' && <ArrowDown size={12} className="mr-1" />}
                        {trend === 'stable' && <Minus size={12} className="mr-1" />}
                        {trendValue}
                    </div>
                )}
            </div>

            <div className="flex items-baseline gap-1">
                <span className={clsx("text-3xl font-bold tracking-tight", statusColors[status])}>
                    {value}
                </span>
                <span className="text-sm text-text-secondary font-medium">{unit}</span>
            </div>

            <div className="mt-auto pt-2 border-t border-border/50">
                <p className="text-xs text-text-secondary">Last updated {date}</p>
            </div>
        </div>
    );
};
