import React from 'react';
import { StyleProp, ViewStyle } from 'react-native';
import { Button, ButtonProps } from 'react-native-paper';
import { IconName } from '../../constants/icons';
import { useAppTheme } from '../../hooks/useAppTheme';

type ButtonSize = 'small' | 'medium' | 'large';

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
  size = 'medium',
  style, 
  children,
  icon,
  ...props 
}) => {
  const theme = useAppTheme();
  
  const buttonStyles = {
    small: { 
      paddingVertical: 4,
      minHeight: 32,
    },
    medium: { 
      paddingVertical: theme.spacing.sm,
      minHeight: 40,
    },
    large: { 
      paddingVertical: theme.spacing.md,
      minHeight: 48,
    },
  };

  return (
    <Button
      mode={mode}
      icon={icon}
      style={[
        { marginVertical: theme.spacing.xs },
        buttonStyles[size],
        style
      ]}
      {...props}
    >
      {children}
    </Button>
  );
};