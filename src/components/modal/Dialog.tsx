import { useLayoutEffect, useRef, type ReactNode } from 'react';
import { createPortal } from 'react-dom';

import { Colors } from '@styles/index';

let openCount = 0;
let previousOverflow = '';

type DialogProps = {
  modalId: string;
  label: string;
  onDismiss: () => void;
  children: ReactNode;
};

export default function Dialog({
  modalId,
  label,
  onDismiss,
  children,
}: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    if (openCount++ === 0) {
      previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
    }
    return () => {
      dialog.close();
      if (--openCount === 0) document.body.style.overflow = previousOverflow;
    };
  }, []);

  return createPortal(
    <dialog
      ref={ref}
      id={`${modalId}-overlay`}
      aria-label={label}
      css={{
        padding: 0,
        border: 0,
        color: 'inherit',
        background: 'transparent',
        maxWidth: '100%',
        maxHeight: '100%',
        overflow: 'auto',
        '::backdrop': { backgroundColor: Colors.dim },
      }}
      onCancel={event => {
        event.preventDefault();
        onDismiss();
      }}
      onPointerDown={event => {
        if (event.target === event.currentTarget && event.button === 0)
          onDismiss();
      }}
    >
      {children}
    </dialog>,
    document.getElementById('root-modal')!,
  );
}
