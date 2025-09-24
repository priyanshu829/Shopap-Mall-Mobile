import { AppIcon } from '@/components/common';
import { BadgeIcon } from '@/components/common/BadgeIcon';
import { useAppTheme } from '@/hooks/useAppTheme';
import { Tabs } from 'expo-router';
import { useState } from 'react';
import { Image, TouchableOpacity, View } from 'react-native';
import { IconButton, Text } from 'react-native-paper';
import Sidebar from '../../components/Sidebar'; // we will create this

export default function TabLayout() {
  const [sidebarVisible, setSidebarVisible] = useState(false);
  const theme = useAppTheme()
  const { spacing } = theme;

  return (
    <>
      {/* Sidebar overlay */}
      {sidebarVisible && <Sidebar onClose={() => setSidebarVisible(false)} />}

      <Tabs
        screenOptions={{
          tabBarActiveTintColor: theme.colors.primary,
          tabBarInactiveTintColor: theme.colors.onSurfaceVariant,
          headerStyle: {
            backgroundColor: theme.colors.surface, // Theme-based header background
          },
          headerTintColor: theme.colors.onSurface, // Header text/icons
          headerTitle: () => (
            <View
              style={
                {
                  width: '100%',
                  paddingLeft: spacing.sm,
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}
            >
              {/* Left side logo + title */}
              <View style={{
                flexDirection: 'row',
                alignItems: 'center'
              }}>
                <Image
                  source={{
                    uri: 'https://storage.googleapis.com/shopap-public-asset/shopap-canva-transparent.png',
                  }}
                  style={{ width: 30, height: 30, marginRight: spacing.sm }}
                  resizeMode="contain"
                />
                <Text
                  variant="titleMedium"
                  style={{ color: theme.colors.primary }}
                >
                  Shopap
                </Text>
              </View>

              {/* Right side: sidebar button */}
              <IconButton
                icon={({ color, size }) => (
                  <AppIcon name={"MENU"} size={size} color={theme.colors.primary} />
                )}
                onPress={() => setSidebarVisible(true)}
              />
            </View>
          ),
          tabBarStyle: {
            backgroundColor: theme.colors.surface,
            borderTopWidth: 0,
            elevation: 4,
          },
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: "Home",
            tabBarIcon: ({ color, size }) => (
              <AppIcon name={"HOME"} size={size} color={color} />
            )
          }}
        />
        <Tabs.Screen
          name="categoriesTab"
          options={{
            title: "Categories",
            tabBarIcon: ({ color, size }) => (
              <AppIcon name="CATEGORIES" size={size} color={color} />
            )
          }}
        />
        <Tabs.Screen
          name="scanQrTab"
          options={{
            title: 'Scan QR',
            tabBarIcon: ({ color, size }) => (
              <AppIcon name="QR_CODE" size={size} color={theme.colors.onPrimary} />
            ),
            tabBarLabelStyle: {
              color: theme.colors.onPrimary, // title color on primary
            },
            tabBarButton: (props) => (
              <TouchableOpacity
                {...props} // important: this passes onPress and other handlers
                style={{
                  backgroundColor: theme.colors.primary,
                  borderRadius: theme.roundness,
                  padding: spacing.sm,
                  marginHorizontal: spacing.sm,
                  alignItems: 'center',
                  justifyContent: 'center',
                  ...props.style, // merge default styles
                }}
              >
                {props.children}
              </TouchableOpacity>
            ),
          }}
        />

        <Tabs.Screen
          name="cartTab"
          options={{
            title: "Cart",
            tabBarIcon: ({ color, size }) => (
              <BadgeIcon badgeCount={7}>
                <AppIcon name="CART" size={size} color={color} />
              </BadgeIcon>
            )
          }}
        />
        <Tabs.Screen
          name="orderTab"
          options={{
            title: "Orders",
            tabBarIcon: ({ color, size }) => (
              <AppIcon name="ORDER" size={size} color={color} />
            ),
          }}
        />
      </Tabs>
    </>
  );
}
