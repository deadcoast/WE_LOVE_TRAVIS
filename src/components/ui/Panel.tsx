import { clsx } from 'clsx';
export const Panel: React.FC<React.PropsWithChildren<{ title?: string; className?: string }>> = ({ title, className, children }) => (
  <div className={clsx('bg-surface border border-border rounded-xl p-6 backdrop-blur shadow-lg', className)}>
    {title && <div className="text-onSurface text-xs mb-3 tracking-widest font-mono">{title}</div>}
    {children}
  </div>
);