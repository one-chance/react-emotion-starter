import {
  type ComponentProps,
  type ReactNode,
  useEffect,
  useEffectEvent,
  useState,
} from 'react';

import { Flex } from '@components/shared';

import Dialog from './Dialog';

type SlideModalProps = ComponentProps<typeof Flex> & {
  modalId: string;
  onClose: (modalId: string) => void;
  position: 'top' | 'left' | 'right' | 'bottom';
  distance: number;
  children: ReactNode;
};

export default function SlideModal({
  modalId,
  children,
  onClose,
  position,
  distance,
  ...props
}: SlideModalProps) {
  const [closing, setClosing] = useState(false);
  const finish = useEffectEvent(() => onClose(modalId));
  const duration = 300;
  useEffect(() => {
    if (!closing) return;
    const timer = window.setTimeout(() => finish(), duration);
    return () => window.clearTimeout(timer);
  }, [closing]);

  const vertical = position === 'top' || position === 'bottom';
  const offset =
    position === 'top' || position === 'left' ? -distance : distance;
  const outside = vertical
    ? `translateY(${offset}px)`
    : `translateX(${offset}px)`;

  return (
    <Dialog
      modalId={modalId}
      label={props['aria-label'] ?? modalId}
      onDismiss={() => setClosing(true)}
    >
      <Flex
        css={{
          position: 'fixed',
          ...(vertical ? { left: 0, right: 0 } : { top: 0, bottom: 0 }),
          [position]: 0,
          transform: closing ? outside : 'none',
          transition: `transform ${duration}ms ease`,
          '@starting-style': { transform: outside },
        }}
        direction="column"
        id={`${modalId}-content`}
        {...props}
      >
        {children}
      </Flex>
    </Dialog>
  );
}
