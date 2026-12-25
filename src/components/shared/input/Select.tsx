import type { ReactNode } from 'react';
import { useEffect, useRef, useState } from 'react';

import { Button, Flex, Icon, Text } from '@components/shared';
import type { Dimension } from '@styles/index';

type SelectProps = {
  name: string;
  children: ReactNode;
  maxHeight?: Dimension;
  disabled?: boolean;
};

export default function Select({
  name,
  children,
  maxHeight,
  disabled,
}: SelectProps) {
  const selectRef = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  const [openedFor, setOpenedFor] = useState<string | null>(null);
  const isOpen = !disabled && openedFor === name;

  useEffect(() => {
    if (!isOpen) return;
    const autoClose = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !selectRef.current?.contains(event.target)
      )
        setOpenedFor(null);
    };
    document.addEventListener('pointerdown', autoClose);
    return () => document.removeEventListener('pointerdown', autoClose);
  }, [isOpen]);

  const close = () => {
    setOpenedFor(null);
    trigger.current?.focus();
  };

  return (
    <Flex
      ref={selectRef}
      css={{ position: 'relative', userSelect: 'none', width: '100%' }}
      direction="column"
      onKeyDown={event => {
        if (isOpen && event.key === 'Escape') {
          event.preventDefault();
          close();
        }
      }}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget))
          setOpenedFor(null);
      }}
    >
      <Button
        ref={trigger}
        type="button"
        aria-expanded={isOpen}
        disabled={disabled}
        onClick={() => setOpenedFor(isOpen ? null : name)}
        background="white"
        border="text-color"
        css={{
          padding: '0 8px',
          lineHeight: '40px',
          gap: 16,
          justifyContent: 'space-between',
        }}
        radius={4}
      >
        <Text color="black">{name}</Text>
        <Icon color="black" name={isOpen ? 'arrowUp' : 'arrowDown'} size={16} />
      </Button>

      {isOpen && (
        <Flex
          onClick={close}
          background="white"
          css={{
            position: 'absolute',
            marginTop: '42px',
            width: '100%',
            boxShadow: `0 0 2px rgba(0, 0, 0, 0.3)`,
          }}
          direction="column"
          maxHeight={maxHeight}
          noScrollbar={!!maxHeight}
          radius={4}
          zIndex={10}
        >
          {children}
        </Flex>
      )}
    </Flex>
  );
}
