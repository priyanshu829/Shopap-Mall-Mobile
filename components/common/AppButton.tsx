import React from 'react';
import { StyleProp, ViewStyle } from 'react-native';
import { Button, ButtonProps } from 'react-native-paper';
import { IconName } from '../../constants/icons';
import { useAppTheme } from '../../hooks/useAppTheme';
import { AppIcon } from './AppIcon';

type ButtonSize = 'SMALL' | 'MEDIUM' | 'LARGE';

interface AppButtonProps extends Omit<ButtonProps, 'icon'> {
  size?: ButtonSize;
  icon?: IconName;
  loading?: boolean;
  disabled?: boolean;
  onPress: () => void;
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}

export const AppButton: React.FC<AppButtonProps> = ({
  mode = 'contained',
  size = 'MEDIUM',
  style,
  children,
  icon,
  ...props
}) => {
  const theme = useAppTheme();

  const buttonStyles = {
    SMALL: {
      paddingVertical: 4,
      minHeight: 32,
    },
    MEDIUM: {
      paddingVertical: theme.spacing.sm,
      minHeight: 40,
    },
    LARGE: {
      paddingVertical: theme.spacing.md,
      minHeight: 48,
    },
  };

  return (
    <Button
      mode={mode}
      icon={icon ? ({ color }) => <AppIcon name={icon} color={color} size={size} /> : undefined}
      style={[
        { marginVertical: theme.spacing.xs, borderRadius: theme.roundness, },
        buttonStyles[size],
        style
      ]}
      {...props}
    >
      {children}
    </Button>
  );
};