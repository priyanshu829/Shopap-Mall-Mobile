// Sidebar.tsx
import { useAppTheme } from '@/hooks/useAppTheme';
import { useRouter } from 'expo-router';
import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, TouchableOpacity, View } from 'react-native';
import { Button, Text } from 'react-native-paper';
import { AppIcon } from './common';
import ThemeSwitcher from './common/ThemeSwitcher';

type SidebarProps = {
  onClose: () => void;
};

export default function Sidebar({ onClose }: SidebarProps) {
  const router = useRouter();
  const theme = useAppTheme();

  const menuItems = [
    { label: 'Become a Seller', icon: 'PROFILE', route: '/become-seller' },
    { label: 'About Us', icon: 'INFO', route: '/about' },
    { label: 'Contact Us', icon: 'PHONE', route: '/contact' },
    { label: 'Terms of Service', icon: 'DOCUMENT', route: '/terms' },
    { label: 'Privacy Policy', icon: 'LOCK', route: '/privacy' },
  ];

  const translateX = useRef(new Animated.Value(300)).current;

  useEffect(() => {
    Animated.timing(translateX, {
      toValue: 0,
      duration: 250,
      useNativeDriver: true,
    }).start();
  }, []);

  const handleNavigate = (route: string) => {
    router.push(route);
    handleClose();
  };

  const handleClose = () => {
    Animated.timing(translateX, {
      toValue: 300,
      duration: 200,
      useNativeDriver: true,
    }).start(() => onClose());
  };

  return (
    <TouchableOpacity
      style={styles.overlay}
      activeOpacity={1}
      onPress={handleClose}
    >
      <Animated.View
        style={[
          styles.sidebar,
          { backgroundColor: theme.colors.background, transform: [{ translateX }] },
        ]}
      >
        {/* Close Button */}
        <TouchableOpacity
          style={[styles.closeButton, { backgroundColor: theme.colors.primary }]}
          onPress={handleClose}
        >
          <AppIcon name={"CLOSE"} size={20} color={theme.colors.onPrimary} />
        </TouchableOpacity>

        {/* Header */}
        <View style={[styles.header, { backgroundColor: theme.colors.primary }]}>
          <View style={[styles.userIcon, { backgroundColor: theme.colors.secondary }]}>
            <AppIcon name={"PROFILE"} size={40} color={theme.colors.onSecondary} />
          </View>
          <Text variant="titleMedium" style={{ color: theme.colors.onPrimary }}>
            Guest User
          </Text>
          <Text variant="bodySmall" style={{ color: theme.colors.onPrimary }}>
            Welcome to Shopap Mall!
          </Text>
          <Button
            mode="contained-tonal"
            style={styles.signInButton}
            labelStyle={{ color: theme.colors.primary }}
            onPress={() => handleNavigate('/signin')}
            icon={() => <AppIcon name={"LOGIN"} size={16} color={theme.colors.primary} />}
          >
            Sign In / Register
          </Button>
        </View>

        {/* Menu Items */}
        <View style={styles.menu}>
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.menuItem}
              onPress={() => handleNavigate(item.route)}
            >
              <AppIcon
                name={item.icon}
                size={20}
                color={theme.colors.onBackground}
                style={{ width: 30 }}
              />
              <Text variant="bodyMedium" style={{ color: theme.colors.onBackground }}>
                {item.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <ThemeSwitcher /> {/* ✅ Theme toggle here */}
          <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceDisabled, marginTop: 10 }}>
            Shopap Mall ©2025
          </Text>
        </View>
      </Animated.View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0,0,0,0.4)',
    zIndex: 999,
  },
  sidebar: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    width: '75%',
    borderTopLeftRadius: 15,
    borderBottomLeftRadius: 15,
    overflow: 'hidden',
    elevation: 10,
  },
  closeButton: {
    position: 'absolute',
    top: 15,
    left: 15,
    zIndex: 10,
    borderRadius: 20,
    padding: 6,
  },
  header: {
    paddingVertical: 30,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  userIcon: {
    padding: 10,
    borderRadius: 50,
    marginBottom: 10,
  },
  signInButton: {
    marginTop: 10,
    borderRadius: 8,
  },
  menu: {
    paddingVertical: 20,
    paddingHorizontal: 15,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  footer: {
    position: 'absolute',
    bottom: 20,
    width: '100%',
    alignItems: 'center',
  },
});


