import { useCallback, useState } from 'react';

export type UseDisclosureOptions = Partial<{
  onClose: () => void;
  onOpen: () => void;
}>;

export function useDisclosure(initialState: boolean, options: UseDisclosureOptions = {}) {
  const [state, dispatch] = useState(initialState);

  const { onOpen, onClose } = options;

  const open = useCallback(() => {
    if (state) return;
    dispatch(true);
    onOpen?.();
  }, [state, onOpen]);

  const close = useCallback(() => {
    if (!state) return;
    dispatch(false);
    onClose?.();
  }, [state, onClose]);

  const toggle = useCallback(() => (state ? close() : open()), [state, close, open]);

  return [state, { open, close, toggle }] as const;
}

export type UseDisclosureReturn = ReturnType<typeof useDisclosure>;
