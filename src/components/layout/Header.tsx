import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { Box, Button, Flex, Icon, NavLink } from '@components/shared';
import { useTheme } from '@hooks/index';

export default function Header() {
  const { i18n, t } = useTranslation();
  const { language } = i18n;
  const { theme, toggleTheme } = useTheme();

  const wrapperRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const [showLanguage, setShowLanguage] = useState(false);

  const changeLanguage = (lang: string) => {
    void i18n.changeLanguage(lang);
    buttonRef.current?.focus();
    setShowLanguage(false);
  };

  useEffect(() => {
    if (!showLanguage) return;
    const handleClickOutside = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !wrapperRef.current?.contains(event.target)
      ) {
        setShowLanguage(false);
      }
    };
    document.addEventListener('pointerdown', handleClickOutside);
    return () =>
      document.removeEventListener('pointerdown', handleClickOutside);
  }, [showLanguage]);

  return (
    <Box
      as="header"
      css={{
        position: 'fixed',
        top: 0,
        right: 0,
        left: 0,
        zIndex: 99,
        width: '100%',
        boxShadow: '0 0 0 1px rgba(0, 0, 0, 0.15)',
      }}
      height={60}
      padding="0 20px"
    >
      <Flex alignItems="center" height="full" justifyContent="between">
        <NavLink size="large" to="/" weight="bold">
          RE Starter
        </NavLink>

        <Flex alignItems="center" gap={8}>
          <Flex
            ref={wrapperRef}
            direction="row"
            justifyContent="end"
            onKeyDown={event => {
              if (event.key === 'Escape' && showLanguage) {
                setShowLanguage(false);
                buttonRef.current?.focus();
              }
            }}
            onBlur={event => {
              if (!event.currentTarget.contains(event.relatedTarget))
                setShowLanguage(false);
            }}
          >
            <Button
              ref={buttonRef}
              aria-label={t('actions.language')}
              aria-expanded={showLanguage}
              height={36}
              width={36}
              onClick={() => setShowLanguage(!showLanguage)}
            >
              <Icon color="icon-color" name="language" size={24} />
            </Button>

            {showLanguage && (
              <Flex
                background="background"
                border="black-200"
                css={{ position: 'absolute', marginTop: '36px' }}
                direction="column"
                minWidth={100}
                padding="10px"
                radius={8}
              >
                <Button
                  css={{ justifyContent: 'flex-start' }}
                  disabled={language.includes('ko')}
                  minHeight={28}
                  onClick={() => changeLanguage('ko')}
                >
                  한국어
                </Button>

                <Button
                  css={{ justifyContent: 'flex-start' }}
                  disabled={language.includes('en')}
                  minHeight={28}
                  onClick={() => changeLanguage('en')}
                >
                  English
                </Button>
              </Flex>
            )}
          </Flex>

          <Button
            aria-label={t('actions.theme')}
            height={36}
            radius={4}
            width={36}
            onClick={toggleTheme}
          >
            <Icon
              color="icon-color"
              name={theme === 'dark' ? 'lightMode' : 'darkMode'}
              size={24}
            />
          </Button>
        </Flex>
      </Flex>
    </Box>
  );
}
