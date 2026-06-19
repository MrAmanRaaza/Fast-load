import React, { useRef } from 'react';
import { Pressable, Animated, Platform, StyleSheet } from 'react-native';
import * as Haptics from 'expo-haptics';

export default function AnimatedButton({
  children,
  onPress,
  style,
  containerStyle,
  activeScale = 0.95,
  activeOpacity = 0.8,
  disabled = false,
}: any) {
  const scale = useRef(new Animated.Value(1)).current;
  const opacity = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    if (disabled) return;
    if (Platform.OS !== 'web') {
      try {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      } catch (e) {}
    }
    Animated.parallel([
      Animated.spring(scale, {
        toValue: activeScale,
        useNativeDriver: true,
        friction: 4,
        tension: 40,
      }),
      Animated.timing(opacity, {
        toValue: activeOpacity,
        duration: 150,
        useNativeDriver: true,
      })
    ]).start();
  };

  const handlePressOut = () => {
    if (disabled) return;
    Animated.parallel([
      Animated.spring(scale, {
        toValue: 1,
        useNativeDriver: true,
        friction: 4,
        tension: 40,
      }),
      Animated.timing(opacity, {
        toValue: 1,
        duration: 150,
        useNativeDriver: true,
      })
    ]).start();
  };

  // Automatically propagate layout style to the outer pressable to prevent flex/dimension collapse
  const flattenedStyle = StyleSheet.flatten(style) || {};
  const propagatedPressableStyle: any = {};
  if (flattenedStyle.flex) propagatedPressableStyle.flex = flattenedStyle.flex;
  if (flattenedStyle.margin) propagatedPressableStyle.margin = flattenedStyle.margin;
  if (flattenedStyle.marginHorizontal) propagatedPressableStyle.marginHorizontal = flattenedStyle.marginHorizontal;
  if (flattenedStyle.marginVertical) propagatedPressableStyle.marginVertical = flattenedStyle.marginVertical;
  if (flattenedStyle.marginTop) propagatedPressableStyle.marginTop = flattenedStyle.marginTop;
  if (flattenedStyle.marginBottom) propagatedPressableStyle.marginBottom = flattenedStyle.marginBottom;
  if (flattenedStyle.marginLeft) propagatedPressableStyle.marginLeft = flattenedStyle.marginLeft;
  if (flattenedStyle.marginRight) propagatedPressableStyle.marginRight = flattenedStyle.marginRight;
  if (flattenedStyle.width) propagatedPressableStyle.width = flattenedStyle.width;
  if (flattenedStyle.height) propagatedPressableStyle.height = flattenedStyle.height;

  return (
    <Pressable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={disabled}
      style={({ pressed }) => [
        propagatedPressableStyle,
        containerStyle,
        Platform.OS === 'web' && { cursor: disabled ? 'default' : 'pointer' } as any
      ]}
    >
      <Animated.View style={[style, { transform: [{ scale }], opacity }]}>
        {children}
      </Animated.View>
    </Pressable>
  );
}
