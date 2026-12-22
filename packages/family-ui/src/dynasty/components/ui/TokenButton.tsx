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

export interface TokenButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

function cn(...classes: (string | false | undefined)[]): string {
  return classes.filter(Boolean).join(' ');
}

export const TokenButton = React.forwardRef<HTMLButtonElement, TokenButtonProps>(
  ({ className, variant = 'primary', size = 'md', ...props }, ref): React.ReactElement => {
    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center rounded bg-[var(--color-bg-secondary)] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed hover:-translate-y-[2px]',
          variant === 'primary' &&
            'border border-[var(--color-accent-gold)] text-[var(--color-accent-gold)] hover:shadow-[0_0_12px_rgba(212,175,55,0.4)]',
          variant === 'secondary' &&
            'border border-[var(--color-text-secondary)] text-[var(--color-text-primary)] hover:border-[var(--color-text-primary)] hover:shadow-[0_0_8px_rgba(232,227,215,0.2)]',
          variant === 'danger' &&
            'border border-[var(--color-accent-vermillion)] text-[var(--color-accent-vermillion)] hover:shadow-[0_0_12px_rgba(200,37,6,0.4)]',
          variant === 'ghost' &&
            'border border-transparent text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-white/5',
          size === 'sm' && 'h-8 px-3 text-xs',
          size === 'md' && 'h-10 px-4 py-2 text-sm',
          size === 'lg' && 'h-12 px-6 py-3 text-base',
          className,
        )}
        {...props}
      />
    );
  },
);

TokenButton.displayName = 'TokenButton';
