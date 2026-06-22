import { Loader2 } from 'lucide-react';

interface LoaderProps {
  size?: 'sm' | 'md' | 'lg';
  fullScreen?: boolean;
  message?: string;
}

export const Loader = ({ size = 'md', fullScreen = false, message }: LoaderProps) => {
  const sizeMap = {
    sm: 24,
    md: 40,
    lg: 56,
  };

  const content = (
    <div className="flex flex-col items-center justify-center gap-4">
      <Loader2 size={sizeMap[size]} className="animate-spin text-primary-500" />
      {message && <p className="text-secondary-600">{message}</p>}
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 bg-white/80 backdrop-blur-sm flex items-center justify-center z-50">
        {content}
      </div>
    );
  }

  return content;
};
