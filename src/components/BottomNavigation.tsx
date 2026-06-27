import { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { colors } from '../theme/colors';

export type TabIconName = 'home' | 'leaf' | 'book' | 'person';

type Props = {
  name: TabIconName;
  label: string;
  focused: boolean;
};

const ICON_MAP: Record<TabIconName, keyof typeof Ionicons.glyphMap> = {
  home: 'home-outline',
  leaf: 'leaf-outline',
  book: 'book-outline',
  person: 'person-outline',
};

const ICON_MAP_FOCUSED: Record<TabIconName, keyof typeof Ionicons.glyphMap> = {
  home: 'home',
  leaf: 'leaf',
  book: 'book',
  person: 'person',
};

export function TabBarIcon({ name, label, focused }: Props) {
  const scale = useRef(new Animated.Value(focused ? 1.1 : 1)).current;

  useEffect(() => {
    Animated.spring(scale, {
      toValue: focused ? 1.12 : 1,
      useNativeDriver: true,
      speed: 40,
      bounciness: 8,
    }).start();
  }, [focused, scale]);

  const iconName = focused ? ICON_MAP_FOCUSED[name] : ICON_MAP[name];
  const color = focused ? colors.sage : colors.textMuted;

  return (
    <View style={styles.tabItem}>
      <Animated.View style={{ transform: [{ scale }] }}>
        <Ionicons name={iconName} size={22} color={color} />
      </Animated.View>
      <Text style={[styles.tabLabel, focused && styles.tabLabelFocused]}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tabItem: {
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 56,
    gap: 3,
  },
  tabLabel: {
    fontSize: 10,
    fontWeight: '500',
    color: colors.textMuted,
    letterSpacing: 0.2,
  },
  tabLabelFocused: {
    fontWeight: '700',
    color: colors.sageDark,
  },
});
