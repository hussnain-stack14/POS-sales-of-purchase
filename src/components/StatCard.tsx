import React from 'react';
import { ArrowUpIcon, ArrowDownIcon } from "@heroicons/react/24/solid";

interface StatCardProps {
    title: string;
    value: string;
    change: string;
    trend: 'up' | 'down';
    icon: React.ElementType;
    gradient: string;
}

export default function StatCard({ title, value, change, trend, icon: Icon, gradient }: StatCardProps) {
    return (
        <div className="relative overflow-hidden rounded-2xl border border-border bg-surface p-6 shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-0.5 group">
            {/* Top gradient accent line */}
            <div
                className="absolute top-0 left-0 right-0 h-0.5 rounded-t-2xl"
                style={{ background: gradient }}
            />

            <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground-muted">{title}</p>
                    <p className="mt-2 font-display font-bold text-3xl tracking-tight text-foreground">{value}</p>
                </div>
                <div
                    className="flex-shrink-0 h-12 w-12 rounded-2xl flex items-center justify-center text-white shadow-md transition-transform group-hover:scale-110 duration-300"
                    style={{ background: gradient }}
                >
                    <Icon className="h-6 w-6" />
                </div>
            </div>

            <div className="mt-4 flex items-center gap-1.5 text-sm">
                <span
                    className={`flex items-center gap-0.5 font-semibold rounded-full px-2 py-0.5 text-xs ${
                        trend === 'up'
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-red-50 text-red-600'
                    }`}
                >
                    {trend === 'up'
                        ? <ArrowUpIcon className="h-3 w-3" />
                        : <ArrowDownIcon className="h-3 w-3" />
                    }
                    {change}
                </span>
                <span className="text-foreground-muted text-xs">vs last month</span>
            </div>
        </div>
    );
}
