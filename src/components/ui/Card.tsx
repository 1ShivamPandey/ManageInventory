interface CardProps {
  children: React.ReactNode;
  className?: string;
  title?: string;
  subtitle?: string;
  icon?: React.ReactNode;
}

export const Card = ({ children, className = '', title, subtitle, icon }: CardProps) => {
  return (
    <div className={`card ${className}`}>
      {title && (
        <div className="mb-4 pb-4 border-b border-secondary-200">
          <div className="flex items-center gap-2">
            {icon && <span className="text-primary-500">{icon}</span>}
            <h3 className="text-lg font-semibold text-secondary-900">{title}</h3>
          </div>
          {subtitle && <p className="text-sm text-secondary-600 mt-1">{subtitle}</p>}
        </div>
      )}
      {children}
    </div>
  );
};
