import { useAtom } from 'jotai';

import { modalState } from '@states/index';

export const useModal = () => {
  const [modals, setModals] = useAtom(modalState);

  const openModal = (modalId: string) => {
    setModals(prev => ({ ...prev, [modalId]: true }));
  };

  const closeModal = (modalId: string) => {
    setModals(prev => ({ ...prev, [modalId]: false }));
  };

  const showModal = (modalId: string) => modals[modalId] || false;

  return { openModal, closeModal, showModal };
};
