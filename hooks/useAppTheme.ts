import { useTheme } from 'react-native-paper';
import { AppTheme } from '../theme/theme';

export const useAppTheme = (): AppTheme => {
  const theme = useTheme() as AppTheme;
  return theme;
};

export const useSpacing = () => {
  const theme = useAppTheme();
  return theme.spacing;
};

export const useColors = () => {
  const theme = useAppTheme();
  return theme.colors;
};

export const useBorderRadius = () => {
  const theme = useAppTheme();
  return theme.borderRadius;
};