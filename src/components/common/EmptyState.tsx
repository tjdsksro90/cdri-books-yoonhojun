interface EmptyStateProps {
  message: string
}

function EmptyState({ message }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center gap-6">
      <img
        src="/images/icon-book.png"
        alt=""
        width={80}
        height={80}
        className="size-20 object-contain"
      />
      <p className="text-caption text-text-secondary">{message}</p>
    </div>
  )
}

export default EmptyState
