import React from 'react';
import { Text, View, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import HomeStackNavigator from './HomeStackNavigator';
import WishlistStackNavigator from './WishlistStackNavigator';
import ProfileScreen from '../screens/ProfileScreen';
import colors from '../constants/colors';
import { useWishlist } from '../context/WishlistContext';

const Tab = createBottomTabNavigator();

function WishlistIcon({ color, size, focused }) {
  const { wishlistCount } = useWishlist();

  return (
    <View>
      <Ionicons name={focused ? 'heart' : 'heart-outline'} size={size} color={color} />
      {wishlistCount > 0 ? (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{wishlistCount > 99 ? '99+' : wishlistCount}</Text>
        </View>
      ) : null}
    </View>
  );
}

export default function AppTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarLabelStyle: styles.label,
        tabBarStyle: styles.tabBar,
        tabBarIcon: ({ color, size, focused }) => {
          if (route.name === 'HomeTab') {
            return <Ionicons name={focused ? 'home' : 'home-outline'} size={size} color={color} />;
          }

          if (route.name === 'WishlistTab') {
            return <WishlistIcon color={color} size={size} focused={focused} />;
          }

          return <Ionicons name={focused ? 'person' : 'person-outline'} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="HomeTab" component={HomeStackNavigator} options={{ title: 'Home' }} />
      <Tab.Screen name="WishlistTab" component={WishlistStackNavigator} options={{ title: 'Wishlist' }} />
      <Tab.Screen name="ProfileTab" component={ProfileScreen} options={{ title: 'Profile' }} />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    minHeight: 62,
    paddingTop: 8,
    paddingBottom: 8,
    borderTopColor: colors.border,
    backgroundColor: colors.surface,
  },
  label: {
    fontSize: 12,
    fontWeight: '800',
  },
  badge: {
    position: 'absolute',
    top: -7,
    right: -12,
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: colors.danger,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 5,
  },
  badgeText: {
    color: colors.surface,
    fontSize: 10,
    fontWeight: '900',
  },
});
