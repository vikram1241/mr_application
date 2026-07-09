import { cn } from '../../lib/cn.js';

const VARIANTS = { primary: 'btn-primary', secondary: 'btn-secondary', ghost: 'btn-ghost', danger: 'btn-danger' };

export default function Button({ variant = 'primary', size, className, children, type = 'button', ...props }) {
  return (
    <button type={type} className={cn(VARIANTS[variant], size === 'sm' && 'btn-sm', className)} {...props}>
      {children}
    </button>
  );
}
