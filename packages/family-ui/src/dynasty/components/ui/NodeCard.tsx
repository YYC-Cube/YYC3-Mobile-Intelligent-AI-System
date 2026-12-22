/**
 * ============================================================
 * YYC³ AI Family — 人从众曌众从人
 * 亦师亦友亦伯乐，一言一语一协同
 * 拟人为本 · AI为核 · 纯粹为心
 * ============================================================
 * @Family   : YYC³ AI Family (永久开源)
 * @License  : Apache-2.0
 * @Homepage : https://matrix.yyc3.top
 * ============================================================
 * 此文件承载家人温度，请以玫瑰之心待之 🌹
 * ============================================================
 */

import React from 'react';

interface NodeCardProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  icon?: React.ReactNode;
  active?: boolean;
  status?: 'online' | 'offline' | 'error' | 'warning';
}

function cn(...classes: (string | false | undefined)[]): string {
  return classes.filter(Boolean).join(' ');
}

export function NodeCard({
  className,
  title,
  icon,
  active,
  status = 'online',
  children,
  ...props
}: NodeCardProps): React.ReactElement {
  return (
    <div
      className={cn(
        'relative rounded border bg-[var(--color-bg-secondary)] p-4 transition-all duration-300',
        active
          ? 'border-[var(--color-accent-gold)] shadow-[0_0_16px_rgba(212,175,55,0.2)]'
          : 'border-[var(--color-text-secondary)]/30',
        className,
      )}
      {...props}
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-2">
          {icon && <span className="text-[var(--color-accent-gold)]">{icon}</span>}
          <h3 className="font-serif text-lg font-bold text-[var(--color-text-primary)] tracking-wider">
            {title}
          </h3>
        </div>
        <div className="flex items-center">
          <span
            className={cn(
              'h-2 w-2 rounded-full',
              status === 'online' &&
                'bg-[var(--color-accent-emerald)] animate-pulse shadow-[0_0_8px_var(--color-accent-emerald)]',
              status === 'offline' && 'bg-[var(--color-text-secondary)]',
              status === 'error' &&
                'bg-[var(--color-accent-vermillion)] shadow-[0_0_8px_var(--color-accent-vermillion)]',
              status === 'warning' &&
                'bg-[var(--color-accent-amber)] shadow-[0_0_8px_var(--color-accent-amber)]',
            )}
          />
        </div>
      </div>
      <div className="text-sm font-sans text-[var(--color-text-secondary)]">{children}</div>
    </div>
  );
}
