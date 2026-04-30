import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect, useState, useCallback, useRef } from 'react';
import { View } from 'react-native';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';
import AnimatedSplashScreen from '@/components/AnimatedSplashScreen';

// Prevent the native splash screen from auto-hiding before we are ready
SplashScreen.preventAutoHideAsync();

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [appIsReady, setAppIsReady] = useState(false);
  const [splashAnimationComplete, setSplashAnimationComplete] = useState(false);
  const nativeSplashHidden = useRef(false);

  useEffect(() => {
    async function prepare() {
      try {
        // Add any initialization logic here (e.g., loading fonts, fetching data, auth check)
        await new Promise((resolve) => setTimeout(resolve, 300));
      } catch (e) {
        console.warn(e);
      } finally {
        setAppIsReady(true);
      }
    }

    prepare();
  }, []);

  // Called when the AnimatedSplashScreen's onLayout fires.
  // onLayout fires after layout is calculated — but pixels may not be
  // composited yet. We use double-rAF to wait until after 2 render frames,
  // guaranteeing the animated splash is actually visible before we
  // dismiss the native splash behind it. This eliminates the flicker.
  const handleAnimatedSplashReady = useCallback(() => {
    if (!nativeSplashHidden.current) {
      nativeSplashHidden.current = true;
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          SplashScreen.hideAsync();
        });
      });
    }
  }, []);

  const handleSplashAnimationComplete = useCallback(() => {
    setSplashAnimationComplete(true);
  }, []);

  if (!appIsReady) {
    // While the app is initializing, keep showing the native splash.
    return null;
  }

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <View style={{ flex: 1 }}>
        <Stack>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
        </Stack>
        <StatusBar style="auto" />

        {/* Animated splash overlay — sits above the main app until animation is done */}
        {!splashAnimationComplete && (
          <AnimatedSplashScreen
            onReady={handleAnimatedSplashReady}
            onAnimationComplete={handleSplashAnimationComplete}
          />
        )}
      </View>
    </ThemeProvider>
  );
}
