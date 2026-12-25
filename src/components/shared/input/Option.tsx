import { useRef, useEffect } from 'react';

import { Button, Text } from '@components/shared';

type OptionProps = {
  values: string[];
  selected: string;
  onSelect: (index: number) => void;
  height?: number;
};

export default function Option({
  values,
  selected,
  onSelect,
  height = 32,
}: OptionProps) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const active = Math.max(0, values.indexOf(selected));
  const count = values.length;

  useEffect(() => {
    if (count) refs.current[active]?.focus();
  }, [active, count]);

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    event.preventDefault();
    const step = event.key === 'ArrowDown' ? 1 : -1;
    refs.current[(index + step + count) % count]?.focus();
  };

  return (
    <>
      {values.map((option, idx) => (
        <Button
          key={option}
          ref={element => {
            refs.current[idx] = element;
          }}
          type="button"
          aria-pressed={selected === option}
          css={{
            minHeight: height,
            justifyContent: 'flex-start',
            overflowY: 'auto',
            padding: '0 8px',
            ':hover': { backgroundColor: '#F3F4F8' },
            ':focus': { backgroundColor: '#E0E2E6' },
            ':first-of-type': { borderRadius: '4px 4px 0 0' },
            ':last-of-type': { borderRadius: '0 0 4px 4px' },
          }}
          tabIndex={idx === active ? 0 : -1}
          onClick={() => onSelect(idx)}
          onKeyDown={e => handleKeyDown(e, idx)}
        >
          <Text color="black" size="small">
            {option}
          </Text>
        </Button>
      ))}
    </>
  );
}
