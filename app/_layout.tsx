import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useCallback, useEffect, useRef, useState } from 'react';
import { View } from 'react-native';
import 'react-native-reanimated';

import AnimatedSplashScreen from '@/components/AnimatedSplashScreen';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Poppins_400Regular, Poppins_500Medium, Poppins_600SemiBold, useFonts } from '@expo-google-fonts/poppins';
import { ThemeProvider } from '@shopify/restyle';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { theme } from '../theme/theme';

// Prevent the native splash screen from auto-hiding before we are ready
SplashScreen.preventAutoHideAsync();

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const [loaded] = useFonts({
    'Poppins': Poppins_400Regular,
    'Poppins-Regular': Poppins_400Regular,
    'Poppins-Medium': Poppins_500Medium,
    'Poppins-SemiBold': Poppins_600SemiBold
  });

  useEffect(() => {
    if (!loaded) {
      console.log('fonts not loaded ', loaded)
    } else {
      console.log('fonts loaded ', loaded)
      SplashScreen.hideAsync();
    }
  }, [loaded]);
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
    <SafeAreaProvider>
      <ThemeProvider theme={theme}>
        <View style={{ flex: 1 }}>
          <Stack>
            <Stack.Screen name="index" options={{ headerShown: false }} />
            <Stack.Screen name="(auth)" options={{ headerShown: false }} />
            <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
            <Stack.Screen name="Register" options={{ headerShown: true }} />
            <Stack.Screen name="ProductDetails" options={{ headerShown: false }} />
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
    </SafeAreaProvider>
  );
}
