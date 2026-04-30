import React, { useEffect } from 'react';
import { Dimensions, Image, StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSequence,
  withSpring,
  withTiming
} from 'react-native-reanimated';

const { width, height } = Dimensions.get('window');

interface AnimatedSplashScreenProps {
  onReady?: () => void;
  onAnimationComplete: () => void;
}

export default function AnimatedSplashScreen({ onReady, onAnimationComplete }: AnimatedSplashScreenProps) {
  const logoScale = useSharedValue(0.3);
  const logoOpacity = useSharedValue(0);
  const logoRotation = useSharedValue(-15);
  const ringScale = useSharedValue(0);
  const ringOpacity = useSharedValue(0);
  const titleOpacity = useSharedValue(0);
  const titleTranslateY = useSharedValue(20);
  const subtitleOpacity = useSharedValue(0);
  const shimmerProgress = useSharedValue(0);
  const exitOpacity = useSharedValue(1);
  const exitScale = useSharedValue(1);

  useEffect(() => {
    // Phase 1: Logo entrance — scale up with spring + fade in + slight rotation
    logoOpacity.value = withTiming(1, { duration: 600 });
    logoScale.value = withSpring(1, {
      damping: 12,
      stiffness: 100,
      mass: 0.8,
    });
    logoRotation.value = withSpring(0, {
      damping: 14,
      stiffness: 90,
    });

    // Phase 2: Decorative ring pulse
    ringScale.value = withDelay(
      400,
      withSequence(
        withSpring(1.1, { damping: 8, stiffness: 80 }),
        withSpring(1, { damping: 12, stiffness: 100 })
      )
    );
    ringOpacity.value = withDelay(400, withTiming(1, { duration: 500 }));

    // Phase 3: Title text fade in
    titleOpacity.value = withDelay(700, withTiming(1, { duration: 500 }));
    titleTranslateY.value = withDelay(
      700,
      withSpring(0, { damping: 14, stiffness: 100 })
    );

    // Phase 4: Subtitle fade in
    subtitleOpacity.value = withDelay(1000, withTiming(1, { duration: 400 }));

    // Phase 5: Shimmer sweep across the logo
    shimmerProgress.value = withDelay(
      1200,
      withTiming(1, { duration: 800, easing: Easing.inOut(Easing.ease) })
    );

    // Phase 6: Exit animation — fade out + slight scale up
    exitOpacity.value = withDelay(
      2600,
      withTiming(0, { duration: 500, easing: Easing.out(Easing.ease) })
    );
    exitScale.value = withDelay(
      2600,
      withTiming(1.1, { duration: 500, easing: Easing.out(Easing.ease) })
    );

    // Trigger callback after all animations complete
    const timeout = setTimeout(() => {
      onAnimationComplete();
    }, 3200);

    return () => clearTimeout(timeout);
  }, []);

  const logoAnimatedStyle = useAnimatedStyle(() => ({
    opacity: logoOpacity.value,
    transform: [
      { scale: logoScale.value },
      { rotate: `${logoRotation.value}deg` },
    ],
  }));

  const ringAnimatedStyle = useAnimatedStyle(() => ({
    opacity: ringOpacity.value,
    transform: [{ scale: ringScale.value }],
  }));

  const titleAnimatedStyle = useAnimatedStyle(() => ({
    opacity: titleOpacity.value,
    transform: [{ translateY: titleTranslateY.value }],
  }));

  const subtitleAnimatedStyle = useAnimatedStyle(() => ({
    opacity: subtitleOpacity.value,
  }));

  const shimmerAnimatedStyle = useAnimatedStyle(() => {
    const translateX = interpolate(
      shimmerProgress.value,
      [0, 1],
      [-width, width]
    );
    return {
      transform: [{ translateX }],
      opacity: interpolate(shimmerProgress.value, [0, 0.5, 1], [0, 0.6, 0]),
    };
  });

  const containerAnimatedStyle = useAnimatedStyle(() => ({
    opacity: exitOpacity.value,
    transform: [{ scale: exitScale.value }],
  }));

  return (
    <Animated.View style={[styles.container, containerAnimatedStyle]} onLayout={onReady}>
      {/* Background gradient layers */}
      <View style={styles.bgGradientTop} />
      <View style={styles.bgGradientBottom} />

      {/* Decorative ring behind logo */}
      <Animated.View style={[styles.ringContainer, ringAnimatedStyle]}>
        <View style={styles.outerRing} />
        <View style={styles.innerRing} />
      </Animated.View>

      {/* Logo */}
      <Animated.View style={[styles.logoContainer, logoAnimatedStyle]}>
        <Image
          source={require('@/assets/images/splash-icon.png')}
          style={styles.logo}
          resizeMode="contain"
        />
        {/* Shimmer overlay */}
        <Animated.View style={[styles.shimmer, shimmerAnimatedStyle]} />
      </Animated.View>

      {/* Brand name */}
      <Animated.View style={titleAnimatedStyle}>
        <Animated.Text style={styles.title}>PURNIMA</Animated.Text>
        <Animated.Text style={styles.titleAccent}>JEWELLERS</Animated.Text>
      </Animated.View>

      {/* Tagline */}
      <Animated.View style={subtitleAnimatedStyle}>
        <Animated.Text style={styles.subtitle}>
          Crafting Elegance Since Generations
        </Animated.Text>
      </Animated.View>

      {/* Decorative dots at the bottom */}
      <Animated.View style={[styles.dotsContainer, subtitleAnimatedStyle]}>
        <View style={styles.dot} />
        <View style={[styles.dot, styles.dotCenter]} />
        <View style={styles.dot} />
      </Animated.View>
    </Animated.View>
  );
}

const GOLD = '#D4A853';
const GOLD_LIGHT = '#F0D78C';
const DARK_BG = '#1A1A2E';
const DARK_BG_ACCENT = '#16213E';

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: DARK_BG,
    zIndex: 999,
  },
  bgGradientTop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: height * 0.4,
    backgroundColor: DARK_BG_ACCENT,
    opacity: 0.6,
  },
  bgGradientBottom: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: height * 0.3,
    backgroundColor: '#0F0F23',
    opacity: 0.5,
  },
  ringContainer: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
  },
  outerRing: {
    width: 260,
    height: 260,
    borderRadius: 130,
    borderWidth: 1,
    borderColor: `${GOLD}30`,
    position: 'absolute',
  },
  innerRing: {
    width: 220,
    height: 220,
    borderRadius: 110,
    borderWidth: 1,
    borderColor: `${GOLD}20`,
    position: 'absolute',
  },
  logoContainer: {
    width: 180,
    height: 180,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    marginBottom: 30,
  },
  logo: {
    width: 160,
    height: 160,
  },
  shimmer: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: 80,
    height: '100%',
    backgroundColor: GOLD_LIGHT,
    opacity: 0.3,
  },
  title: {
    fontSize: 36,
    fontWeight: '200',
    letterSpacing: 14,
    color: GOLD_LIGHT,
    textAlign: 'center',
  },
  titleAccent: {
    fontSize: 22,
    fontWeight: '600',
    letterSpacing: 10,
    color: GOLD,
    textAlign: 'center',
    marginTop: 4,
  },
  subtitle: {
    fontSize: 13,
    fontWeight: '300',
    letterSpacing: 3,
    color: `${GOLD}99`,
    textAlign: 'center',
    marginTop: 16,
    textTransform: 'uppercase',
  },
  dotsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 40,
    gap: 8,
  },
  dot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: `${GOLD}50`,
  },
  dotCenter: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: GOLD,
  },
});
