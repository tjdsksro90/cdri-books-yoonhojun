interface EmptyStateProps {
  message: string;
}

function EmptyState({ message }: EmptyStateProps) {
  return (
    <div className="my-20 flex flex-col items-center gap-6 md:my-30">
      <img src="/images/icon-book.png" alt="" width={80} height={80} className="size-20 object-contain" />
      <p className="text-caption text-text-secondary">{message}</p>
    </div>
  );
}

export default EmptyState;
