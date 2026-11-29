import type { ReactNode } from 'react';

interface EmptyStateProps {
  message: string;
  action?: ReactNode;
}

function EmptyState({ message, action }: EmptyStateProps) {
  return (
    <div className="my-20 flex flex-col items-center gap-6 md:my-30">
      <img src="/images/icon-book.png" alt="" width={80} height={80} className="size-20 object-contain" />
      <p className="text-caption text-text-secondary">{message}</p>
      {action}
    </div>
  );
}

export default EmptyState;
