import { useEffect, useId, useRef } from 'react';

interface ConfirmDialogProps {
  title: string;
  description: string;
  confirmLabel: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function ConfirmDialog({ title, description, confirmLabel, onConfirm, onCancel }: ConfirmDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const cancelRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    cancelRef.current?.focus();
    return () => dialog?.close();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      onCancel={(event) => { event.preventDefault(); onCancel(); }}
      className="fixed inset-0 m-auto w-90 max-w-[calc(100vw-32px)] rounded-lg bg-white p-6 text-text-primary shadow-xl backdrop:bg-black/40"
    >
      <h2 id={titleId} className="text-title3 leading-7">{title}</h2>
      <p id={descriptionId} className="mt-3 break-words text-body2 leading-6 text-text-secondary">{description}</p>
      <div className="mt-6 flex gap-2">
        <button ref={cancelRef} type="button" onClick={onCancel} className="h-12 flex-1 rounded-lg bg-light-gray text-caption">
          취소
        </button>
        <button
          type="button"
          onClick={() => { dialogRef.current?.close(); onConfirm(); }}
          className="h-12 flex-1 rounded-lg bg-primary text-caption text-white"
        >
          {confirmLabel}
        </button>
      </div>
    </dialog>
  );
}
