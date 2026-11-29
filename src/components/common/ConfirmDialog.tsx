import { useEffect, useId, useRef, type MouseEvent } from 'react';
import Button from '@/components/common/Button';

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

  const isBackdropPressRef = useRef(false);

  const handleCancel = () => {
    dialogRef.current?.close();
    onCancel();
  };

  const handleMouseDown = (event: MouseEvent<HTMLDialogElement>) => {
    isBackdropPressRef.current = event.target === event.currentTarget;
  };

  const handleClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (isBackdropPressRef.current && event.target === event.currentTarget) handleCancel();
    isBackdropPressRef.current = false;
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      onCancel={(event) => {
        event.preventDefault();
        handleCancel();
      }}
      onMouseDown={handleMouseDown}
      onClick={handleClick}
      className="fixed inset-0 m-auto w-90 max-w-[calc(100vw-32px)] rounded-lg bg-white p-0 text-text-primary shadow-xl backdrop:bg-black/40"
    >
      <div className="p-6">
        <h2 id={titleId} className="text-title3 leading-7">
          {title}
        </h2>
        <p id={descriptionId} className="mt-3 break-words text-body2 leading-6 text-text-secondary">
          {description}
        </p>
        <div className="mt-6 flex gap-2">
          <Button ref={cancelRef} variant="gray" onClick={handleCancel} className="flex-1">
            취소
          </Button>
          <Button
            onClick={() => {
              dialogRef.current?.close();
              onConfirm();
            }}
            className="flex-1"
          >
            {confirmLabel}
          </Button>
        </div>
      </div>
    </dialog>
  );
}
