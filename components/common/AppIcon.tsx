import { MaterialCommunityIcons } from '@expo/vector-icons';
import React from 'react';
import { StyleProp, TextStyle } from 'react-native';
import { useTheme } from 'react-native-paper';
import { ICONS, ICON_SIZES, IconName, IconSizeKey, IconSizeValue } from '../../constants/icons';

interface AppIconProps {
  name: IconName;
  size?: IconSizeKey | IconSizeValue | number;
  color?: string;
  style?: StyleProp<TextStyle>;
}

export const AppIcon: React.FC<AppIconProps> = ({ 
  name, 
  size = 'MEDIUM', 
  color, 
  style,
  ...props 
}) => {
  const theme = useTheme();
  
  // Handle size prop - could be a key or direct number
  const iconSize = typeof size === 'string' 
    ? ICON_SIZES[size as IconSizeKey] 
    : size;
  
  return (
    <MaterialCommunityIcons
      name={ICONS[name]}
      size={iconSize}
      color={color || theme.colors.onSurface}
      style={style}
      {...props}
    />
  );
};

export { ICON_SIZES };

