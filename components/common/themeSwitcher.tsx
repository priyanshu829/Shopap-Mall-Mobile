import { useAppTheme } from '@/hooks/useAppTheme';
import { setThemeMode } from '@/redux/slice/themeSlice';
import { RootState } from '@/redux/store';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Button, Text } from 'react-native-paper';
import { useDispatch, useSelector } from 'react-redux';
import { AppIcon } from './AppIcon';

export default function ThemeSwitcher() {
  const dispatch = useDispatch();
  const theme = useAppTheme()
  const themeMode = useSelector((state: RootState) => state.theme.themeMode);

  const toggleTheme = async () => {
    const newMode = themeMode === 'dark' ? 'light' : 'dark';
    dispatch(setThemeMode(newMode));
    await AsyncStorage.setItem('themeMode', newMode);
  };

  return <Button 
  icon={() => <AppIcon name={themeMode === "dark" ? 'SUN_ICON': 'MOON_ICON'} size={16} color={theme.colors.primary} />}
   onPress={toggleTheme}>
    <Text>{themeMode === "dark" ? "Light Mode" : "Dark Mode"}</Text>
   </Button>;
}
