import React from 'react';
import { StyleProp, ViewStyle } from 'react-native';
import { Card, CardProps } from 'react-native-paper';
import { useAppTheme } from '../../hooks/useAppTheme';

interface AppCardProps extends Omit<CardProps, 'elevation'> {
  children: React.ReactNode;
  elevation?: 'none' | 'low' | 'medium' | 'high';
  style?: StyleProp<ViewStyle>;
}

export const AppCard: React.FC<AppCardProps> = ({ 
  children, 
  elevation = 'low',
  style, 
  ...props 
}) => {
  const theme = useAppTheme();

  return (
    <Card
      style={[
        {
          margin: theme.spacing.sm,
          backgroundColor: theme.colors.surface,
        },
        style
      ]}
      elevation={theme.elevation[elevation]}
      {...props}
    >
      {children}
    </Card>
  );
};