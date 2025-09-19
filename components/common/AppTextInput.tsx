import React from 'react';
import { StyleProp, TextStyle } from 'react-native';
import { TextInput, TextInputProps } from 'react-native-paper';
import { IconName, ICONS } from '../../constants/icons';
import { useAppTheme } from '../../hooks/useAppTheme';

interface AppTextInputProps extends Omit<TextInputProps, 'left' | 'right'> {
  leftIcon?: IconName;
  rightIcon?: IconName;
  onRightIconPress?: () => void;
  style?: StyleProp<TextStyle>;
}

export const AppTextInput: React.FC<AppTextInputProps> = ({
  leftIcon,
  rightIcon,
  onRightIconPress,
  style,
  ...props
}) => {
  const theme = useAppTheme();
  return (
    <TextInput
      style={[
        { marginVertical: theme.spacing.xs },
        style
      ]}
      dense
      mode="outlined"
      left={leftIcon ? <TextInput.Icon icon={ICONS[leftIcon]} /> : undefined}
      right={rightIcon ? (
        <TextInput.Icon
          icon={ICONS[rightIcon]}
          onPress={onRightIconPress}
        />
      ) : undefined}
      {...props}
    />
  );
};