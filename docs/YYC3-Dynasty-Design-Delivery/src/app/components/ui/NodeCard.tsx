import React from 'react';
import { cn } from './Badge';

interface NodeCardProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  icon?: React.ReactNode;
  active?: boolean;
  status?: 'online' | 'offline' | 'error' | 'warning';
}

export function NodeCard({ className, title, icon, active, status = 'online', children, ...props }: NodeCardProps) {
  return (
    <div
      className={cn(
        "relative rounded border bg-imperial-panel p-4 transition-all duration-300",
        active ? "border-imperial-gold shadow-[0_0_16px_rgba(212,175,55,0.2)]" : "border-imperial-gray/30",
        className
      )}
      {...props}
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-2">
          {icon && <span className="text-imperial-gold">{icon}</span>}
          <h3 className="font-serif text-lg font-bold text-imperial-text tracking-wider">{title}</h3>
        </div>
        <div className="flex items-center">
          <span className={cn(
            "h-2 w-2 rounded-full",
            {
              "bg-imperial-green animate-pulse shadow-[0_0_8px_var(--color-imperial-green)]": status === 'online',
              "bg-imperial-gray": status === 'offline',
              "bg-imperial-red shadow-[0_0_8px_var(--color-imperial-red)]": status === 'error',
              "bg-imperial-gold shadow-[0_0_8px_var(--color-imperial-gold)]": status === 'warning',
            }
          )} />
        </div>
      </div>
      <div className="text-sm font-sans text-imperial-gray">
        {children}
      </div>
    </div>
  );
}
