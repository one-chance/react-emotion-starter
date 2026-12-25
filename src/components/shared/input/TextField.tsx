import { useId, type ComponentProps } from 'react';

import { Flex, Icon, Input, Label, Text } from '@components/shared';
import { Colors, type ColorToken } from '@styles/index';

type TextFieldProps = ComponentProps<typeof Input> & {
  as: 'underlined' | 'outlined';
  placeholder: string;
  border: ColorToken;
  error?: string;
  correct?: boolean;
};

export default function TextField({
  as,
  placeholder,
  background,
  border,
  error,
  correct,
  ...props
}: TextFieldProps) {
  const generatedId = useId();
  const id = props.id ?? generatedId;
  const outlined = as === 'outlined';
  const describedBy = [props['aria-describedby'], error && `${id}-error`]
    .filter(Boolean)
    .join(' ');

  return (
    <Flex direction="column">
      <Flex
        css={{
          position: 'relative',
          backgroundColor: background && Colors[background],
          ...(outlined
            ? { marginTop: 16, border: '1px solid gray', borderRadius: 4 }
            : {
                marginTop: 10,
                padding: '10px 0',
                borderBottom: '1px solid gray',
              }),
          ':focus-within': {
            borderColor: Colors[border],
            '& label': { color: Colors[border] },
          },
          '&:focus-within label, &:has(input:not(:placeholder-shown)) label': {
            transform: outlined
              ? 'scale(.8) translate(-10px, -40px)'
              : 'scale(.8) translateY(-30px)',
          },
        }}
      >
        <Label
          htmlFor={id}
          color="gray"
          css={{
            position: 'absolute',
            top: outlined ? 12 : 10,
            left: outlined ? 10 : 0,
            lineHeight: '20px',
            transformOrigin: 'bottom left',
            transition: 'transform 0.3s cubic-bezier(.4,0,.2,1)',
          }}
        >
          {placeholder}
        </Label>
        <Input
          minHeight={outlined ? 40 : 16}
          padding={outlined ? '8px' : '0'}
          aria-invalid={!!error}
          {...props}
          placeholder=" "
          id={id}
          aria-describedby={describedBy || undefined}
        />
        {correct && <Icon color="green" name="correct" size={16} />}
      </Flex>
      {error && (
        <Text
          id={`${id}-error`}
          color="red"
          css={{ marginTop: 8, lineHeight: 1, minHeight: 0 }}
          size="small"
        >
          {error}
        </Text>
      )}
    </Flex>
  );
}
