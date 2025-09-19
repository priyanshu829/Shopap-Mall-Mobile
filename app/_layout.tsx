import AppInit from '@/components/AppInit';
import { hydrateTheme } from '@/redux/slice/themeSlice';
import { RootState, store } from '@/redux/store';
import { darkTheme, lightTheme } from '@/theme/theme';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Stack } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { useColorScheme } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { PaperProvider } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider, useDispatch, useSelector } from 'react-redux';

// -------------------
//  Inner UI - This is the main APP/UI setup part.
// -------------------
function RootLayoutInner() {
  const systemColorScheme = useColorScheme();
  const themeMode = useSelector((state: RootState) => state.theme.themeMode);

  const isDark =
    themeMode === 'dark' ||
    (themeMode === 'system' && systemColorScheme === 'dark');

  const theme = isDark ? darkTheme : lightTheme;

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <PaperProvider
          theme={theme}
          settings={{
            icon: (props) => <MaterialCommunityIcons {...props} />,
          }}
        >
          <AppInit />
          <Stack
            screenOptions={{
              headerTitle: "Shopap",
              headerStyle: { backgroundColor: theme.colors.surface },
              headerTintColor: theme.colors.primary,
            }}
          >
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            <Stack.Screen name="+not-found" />
            <Stack.Screen name='select-location' />
            <Stack.Screen name="store/[domain]" />
            <Stack.Screen name='store/[domain]/product' />
            <Stack.Screen name='auth-screen' options={{ headerShown: false }} />
          </Stack>
        </PaperProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

// -------------------
//  Hydration Wrapper - This part makes sure the app remembers the theme from storage when you reopen it.
// -------------------
function RootLayoutWithHydration() {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const storedMode = await AsyncStorage.getItem('themeMode');
        if (storedMode) {
          dispatch(hydrateTheme(storedMode as any));
        }
      } finally {
        setLoading(false);
      }
    })();
  }, [dispatch]);

  if (loading) {
    return null; // could render splash or loader
  }

  return <RootLayoutInner />;
}

// -------------------
//  Root Export - This is the root entry that connects Redux with app.
// -------------------
export default function Main() {
  return (
    <Provider store={store}>
      <RootLayoutWithHydration />
    </Provider>
  );
}
