import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { TabBarIcon } from '../components/BottomNavigation';
import HomeScreen from '../screens/HomeScreen';
import MemoryGardenScreen from '../screens/MemoryGardenScreen';
import MemoryJournalScreen from '../screens/MemoryJournalScreen';
import ProfileScreen from '../screens/ProfileScreen';
import { colors } from '../theme/colors';
import type { MainTabParamList } from './types';

const Tab = createBottomTabNavigator<MainTabParamList>();

export default function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.background },
        headerTintColor: colors.text,
        headerShadowVisible: false,
        headerTitleStyle: { fontWeight: '600' },
        tabBarStyle: {
          backgroundColor: colors.card,
          borderTopColor: colors.border,
          borderTopWidth: 1,
          height: 68,
          paddingBottom: 10,
          paddingTop: 6,
        },
        tabBarShowLabel: false,
        animation: 'fade',
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <TabBarIcon name="home" label="Home" focused={focused} />
          ),
        }}
      />
      <Tab.Screen
        name="Garden"
        component={MemoryGardenScreen}
        options={{
          title: 'Memory Garden',
          tabBarIcon: ({ focused }) => (
            <TabBarIcon name="leaf" label="Garden" focused={focused} />
          ),
        }}
      />
      <Tab.Screen
        name="Journal"
        component={MemoryJournalScreen}
        options={{
          title: 'Memory Journal',
          tabBarIcon: ({ focused }) => (
            <TabBarIcon name="book" label="Journal" focused={focused} />
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          title: 'Profile',
          tabBarIcon: ({ focused }) => (
            <TabBarIcon name="person" label="Profile" focused={focused} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}
