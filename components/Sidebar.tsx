import { useAppTheme } from '@/hooks/useAppTheme';
import { logoutUser } from '@/lib/auth';
import { selectors as customerSelector } from '@/redux/slice/customerSlice';
import { useRouter } from 'expo-router';
import React, { useEffect, useRef } from 'react';
import { Animated, Dimensions, Linking, StyleSheet, TouchableOpacity, View } from 'react-native';
import { Avatar, Button, Divider, Text } from 'react-native-paper';
import { useSelector } from 'react-redux';
import { AppIcon } from './common';
import ThemeSwitcher from './common/ThemeSwitcher';

type SidebarProps = {
  onClose: () => void;
};

const loggedInMenuItems = [
  { label: 'Profile', icon: 'PROFILE', route: '/protected/profile' },
  { label: 'Orders', icon: 'ORDER', route: '/protected/orders' },
  { label: 'Points History', icon: 'HISTORY', route: '/protected/points-history' },
];
const menuItems = [
  { label: 'Become a Seller', icon: 'STORE', route: 'https://shopap.in' },
  { label: 'About Us', icon: 'INFO', route: 'https://shopapmall.com/about-us' },
  { label: 'Contact Us', icon: 'PHONE', route: 'https://shopapmall.com/contact-us' },
  { label: 'Terms of Service', icon: 'DOCUMENT', route: 'https://shopapmall.com/terms-of-service' },
  { label: 'Privacy Policy', icon: 'LOCK', route: 'https://shopapmall.com/privacy-policy' },
  { label: 'Refund & Cancellation', icon: 'HELP_CIRCLE_OUTLINE', route: 'https://shopapmall.com/refund-cancellation' },
];
export default function Sidebar({ onClose }: SidebarProps) {
  const router = useRouter();
  const theme = useAppTheme();
  const customerProfile = useSelector(customerSelector.selectCustomerProfile)
  const customerPoints = useSelector(customerSelector.selectCustomerPoints)
  const isLoggedIn = useSelector(customerSelector.selectIsAuthenticated)


  const translateX = useRef(new Animated.Value(300)).current;

  useEffect(() => {
    Animated.timing(translateX, {
      toValue: 0,
      duration: 250,
      useNativeDriver: true,
    }).start();
  }, []);



  const handleNavigate = (route: string) => {
    if (route.startsWith('http')) {
      Linking.openURL(route); // external link
    } else {
      router.push(route);      // internal route
    }
    handleClose();
  };


  const handleClose = () => {
    Animated.timing(translateX, {
      toValue: 300,
      duration: 200,
      useNativeDriver: true,
    }).start(() => onClose());
  };


  const handleLogout = () => {
    logoutUser()
    handleClose()
  }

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
            {isLoggedIn && customerProfile?.profile_pic_url ? (
              <Avatar.Image
                size={40}
                source={{ uri: customerProfile.profile_pic_url }}
              />
            ) : isLoggedIn ? (
              <Avatar.Text
                size={40}
                label={customerProfile?.first_name?.[0] + customerProfile?.last_name?.[0] || ""}
                style={{ backgroundColor: theme.colors.secondary, }}
                color={theme.colors.onSecondary}
              />
            ) : <AppIcon name={"PROFILE"} size={40} color={theme.colors.onSecondary} />
            }

          </View>
          <Text variant="titleMedium" style={{ color: theme.colors.onPrimary }}>
            {isLoggedIn
              ? customerProfile?.first_name || customerProfile?.last_name
                ? `${customerProfile?.first_name} ${customerProfile?.last_name}`
                : customerProfile?.phone
              : 'Guest User'}
          </Text>
          {isLoggedIn && (
            <Text
              variant="bodySmall"
              style={{ color: theme.colors.onPrimary, margin: 4 }}
            >
              {`Points: ${customerPoints?.available_points ?? 0}`}
            </Text>
          )}

          <Text variant="bodySmall" style={{ color: theme.colors.onPrimary }}>
            Welcome to Shopap Mall!
          </Text>
          {isLoggedIn ? (
            <Button
              mode="contained-tonal"
              style={styles.signInButton}
              labelStyle={{ color: theme.colors.primary }}
              onPress={handleLogout}
              icon={() => <AppIcon name="LOGOUT" size={16} color={theme.colors.primary} />}
            >
              Logout
            </Button>
          ) : (
            <Button
              mode="contained-tonal"
              style={styles.signInButton}
              labelStyle={{ color: theme.colors.primary }}
              onPress={() => handleNavigate('/auth-screen')}
              icon={() => <AppIcon name="LOGIN" size={16} color={theme.colors.primary} />}
            >
              Sign In / Register
            </Button>
          )}
        </View>

        {/* Menu Items */}
        <View style={styles.menu}>
          {isLoggedIn && (
            <>
              {loggedInMenuItems.map((item, index) => (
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

              {/* Divider between dynamic items and Become a Seller */}
              <Divider style={{ marginVertical: 10, backgroundColor: theme.colors.onSurfaceDisabled }} />
            </>
          )}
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
    width: Math.min(Dimensions.get('window').width * 0.75, 300),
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


