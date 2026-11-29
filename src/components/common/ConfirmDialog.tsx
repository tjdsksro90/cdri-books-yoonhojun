import { useEffect, useId, useRef, type MouseEvent } from 'react';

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

  // 배경에서 누르기 시작했는지 기록 (안에서 드래그하다 배경에서 손을 떼는 경우는 닫지 않기 위함)
  const isBackdropPressRef = useRef(false);

  const handleCancel = () => {
    // DOM에서 제거하기 전에 닫아야 브라우저가 원래 버튼으로 포커스를 복원한다.
    dialogRef.current?.close();
    onCancel();
  };

  // 내용은 안쪽 div에 있어서 event.target이 dialog 자신이면 배경(::backdrop)을 누른 것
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
      onCancel={(event) => { event.preventDefault(); handleCancel(); }}
      onMouseDown={handleMouseDown}
      onClick={handleClick}
      className="fixed inset-0 m-auto w-90 max-w-[calc(100vw-32px)] rounded-lg bg-white p-0 text-text-primary shadow-xl backdrop:bg-black/40"
    >
      <div className="p-6">
        <h2 id={titleId} className="text-title3 leading-7">{title}</h2>
        <p id={descriptionId} className="mt-3 break-words text-body2 leading-6 text-text-secondary">{description}</p>
        <div className="mt-6 flex gap-2">
          <button ref={cancelRef} type="button" onClick={handleCancel} className="h-12 flex-1 rounded-lg bg-light-gray text-caption">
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
      </div>
    </dialog>
  );
}
