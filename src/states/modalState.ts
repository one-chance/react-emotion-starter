import { atom } from 'jotai';

type ModalId = { [key: string]: boolean };

export const modalState = atom<ModalId>({});
