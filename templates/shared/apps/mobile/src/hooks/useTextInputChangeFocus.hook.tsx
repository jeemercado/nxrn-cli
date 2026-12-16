import React, { useRef } from 'react';
import { TextInput } from 'react-native';

export function useTextInputChangeFocus(): [React.RefObject<React.ComponentRef<typeof TextInput> | null>, () => void] {
  const ref = useRef<React.ComponentRef<typeof TextInput>>(null);

  function changeFocus() {
    ref?.current?.focus();
  }

  return [ref, changeFocus];
}
