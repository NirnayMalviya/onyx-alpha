import clsx from 'clsx';

export function Button({ children, variant='primary', size='md', full=false, glow=false, onClick, type='button', disabled=false, className, style }) {
  const V = { primary:'btn-primary', secondary:'btn-secondary', ghost:'btn-ghost', upgrade:'btn-upgrade', danger:'btn-danger' };
  const S = { sm:'btn-sm', md:'', lg:'btn-lg' };
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      style={style}
      className={clsx(V[variant], S[size], full && 'btn-full', glow && 'btn-glow', className)}
    >
      {children}
    </button>
  );
}
