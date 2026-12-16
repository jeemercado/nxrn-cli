import { BottomSheetTextInput as RNBottomSheetTextInput } from '@gorhom/bottom-sheet';
import React, { useState } from 'react';
import {
  Pressable,
  TextInputProps as RNTextInputProps,
  StyleProp,
  TextStyle,
  View,
} from 'react-native';

import { DefaultNameInputProps } from './constants';

import { CrossIcon } from '@/icons';
import {
  colors,
  defaultInputContainerStyle,
  defaultInputTextStyle,
  disabledInputStyle,
  focusedInputStyle,
  tw,
} from '@/tailwind';
import { DefaultComponentProps } from '@/types/component.type';

export type BottomSheetTextInputProps = DefaultComponentProps &
  RNTextInputProps & {
    textInputRef?: React.RefObject<React.ComponentRef<typeof RNBottomSheetTextInput> | null>;
    textStyle?: StyleProp<TextStyle>;
    showClearButton?: boolean;
    onClearButtonPress?: () => void;
  };

export function BottomSheetTextInput(props: BottomSheetTextInputProps) {
  const {
    isDisabled = false,
    multiline = false,
    onBlur,
    onChangeText,
    onClearButtonPress,
    onFocus,
    placeholder,
    showClearButton = true,
    style,
    textInputRef,
    textStyle,
    value,
    ...extraProps
  } = props;
  const [isClearButtonVisible, setIsClearButtonVisible] = useState<boolean>(false);
  const [isFocused, setFocused] = useState<boolean>(false);

  function handleOnChangeText(text: string) {
    onChangeText?.(text);

    if (showClearButton) {
      setIsClearButtonVisible(text.length > 0);
    }
  }

  function handleOnClearPress() {
    handleOnChangeText?.('');
    onClearButtonPress?.();
  }

  function handleOnFocus(e: Parameters<NonNullable<RNTextInputProps['onFocus']>>[0]) {
    setFocused(true);

    const shouldShowClearButton = showClearButton && value?.length;
    if (shouldShowClearButton) {
      setIsClearButtonVisible(true);
    }
    onFocus?.(e);
  }

  function handleOnBlur(e: Parameters<NonNullable<RNTextInputProps['onBlur']>>[0]) {
    setFocused(false);

    const shouldShowClearButton = showClearButton && value?.length;
    if (shouldShowClearButton) {
      setIsClearButtonVisible(false);
    }
    onBlur?.(e);
  }

  return (
    <View
      style={[
        defaultInputContainerStyle,
        tw`dark:border-divider dark:bg-surface`,
        focusedInputStyle(isFocused),
        disabledInputStyle(isDisabled),
        style,
      ]}
    >
      <RNBottomSheetTextInput
        {...DefaultNameInputProps}
        ref={textInputRef}
        editable={!isDisabled}
        multiline={multiline}
        placeholder={placeholder}
        placeholderTextColor={colors.gray[500]}
        selectionColor={colors.primary[400]}
        style={[defaultInputTextStyle, tw`dark:text-foreground`, textStyle]}
        value={value}
        onBlur={(e) => handleOnBlur(e)}
        onChangeText={handleOnChangeText}
        onFocus={(e) => handleOnFocus(e)}
        {...extraProps}
      />
      {isClearButtonVisible && (
        <Pressable
          hitSlop={30}
          style={tw`items-center justify-center`}
          testID="clear-button"
          onPress={handleOnClearPress}
        >
          <CrossIcon style={tw`text-subtitle`} />
        </Pressable>
      )}
    </View>
  );
}
