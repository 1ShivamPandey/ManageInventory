import { ReactNode } from 'react';

interface BadgeProps {
  variant: 'success' | 'warning' | 'danger' | 'info' | 'secondary';
  children: ReactNode;
}

export const Badge = ({ variant, children }: BadgeProps) => {
  const variantClasses = {
    success: 'badge-success',
    warning: 'badge-warning',
    danger: 'badge-danger',
    info: 'badge-info',
    secondary: 'bg-secondary-100 text-secondary-800',
  };

  return <span className={`badge ${variantClasses[variant]}`}>{children}</span>;
};
