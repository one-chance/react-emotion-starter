import type { ComponentProps, ReactNode } from 'react';

import { Flex } from '@components/shared';

import Dialog from './Dialog';

type ModalProps = ComponentProps<typeof Flex> & {
  modalId: string;
  onClose: (modalId: string) => void;
  children: ReactNode;
};

export default function Modal({
  modalId,
  onClose,
  children,
  ...props
}: ModalProps) {
  return (
    <Dialog
      modalId={modalId}
      label={props['aria-label'] ?? modalId}
      onDismiss={() => onClose(modalId)}
    >
      <Flex
        direction="column"
        id={`${modalId}-content`}
        padding="20px"
        {...props}
      >
        {children}
      </Flex>
    </Dialog>
  );
}
