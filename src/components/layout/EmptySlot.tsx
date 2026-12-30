import type { ReactNode } from 'react';

interface EmptySlotProps {
  title?: string;
  description?: string;
  minHeight?: string;
  action?: ReactNode;
  children?: ReactNode;
  className?: string;
}

/**
 * Khối khung rỗng đại diện cho vùng giao diện chưa triển khai dữ liệu / logic.
 */
export function EmptySlot({
  title,
  description,
  minHeight = 'min-h-[120px]',
  action,
  children,
  className = '',
}: EmptySlotProps) {
  return (
    <div
      className={`fw-empty-zone rounded-xl p-5 flex flex-col justify-center ${minHeight} ${className}`}
    >
      {(title || description) && (
        <div className="space-y-1">
          {title && (
            <p className="text-sm font-medium text-fw-ink">{title}</p>
          )}
          {description && (
            <p className="text-xs text-fw-muted leading-relaxed">{description}</p>
          )}
        </div>
      )}
      {children}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
