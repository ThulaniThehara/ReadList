import { Feather } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import React from 'react';
import { StyleSheet, View } from 'react-native';

import { HomeScreen } from '../features/books/screens/HomeScreen';
import { FavouritesScreen } from '../features/favourites/screens/FavouritesScreen';
import { ProfileScreen } from '../features/profile/screens/ProfileScreen';
import { theme } from '../theme/theme';
import { useTheme } from '../theme/useTheme';
import type { MainTabParamList } from './types';

const Tab = createBottomTabNavigator<MainTabParamList>();

const TAB_ICONS: Record<keyof MainTabParamList, keyof typeof Feather.glyphMap> = {
  Home: 'home',
  Favourites: 'heart',
  Profile: 'user',
};

// Main app: bottom tabs matching Figma "04 / TAB BAR" with active pill and Feather icons.
export const MainTabs: React.FC = () => {
  const { colors } = useTheme();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primaryDark,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarLabelStyle: styles.tabLabel,
        tabBarItemStyle: styles.tabItem,
        tabBarStyle: [
          styles.tabBar,
          { backgroundColor: colors.card, borderTopColor: colors.border },
        ],
        tabBarIcon: ({ color, focused }) => (
          <View style={[styles.pill, focused && { backgroundColor: colors.primarySoft }]}>
            <Feather name={TAB_ICONS[route.name]} size={theme.sizes.icon.md} color={color} />
          </View>
        ),
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} options={{ title: 'Discover' }} />
      <Tab.Screen name="Favourites" component={FavouritesScreen} options={{ title: 'Favourites' }} />
      <Tab.Screen name="Profile" component={ProfileScreen} options={{ title: 'Profile' }} />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    borderTopWidth: 1,
    height: 68,
    paddingTop: 6,
    paddingBottom: 8,
    elevation: 0,
  },
  tabItem: {
    minHeight: theme.touchTarget,
  },
  tabLabel: {
    ...theme.typography.tabLabel,
    marginTop: 2,
  },
  pill: {
    width: 62,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
