import { useAppTheme } from '@/hooks/useAppTheme'
import React from 'react'
import { StyleSheet } from 'react-native'
import { ActivityIndicator, Surface } from 'react-native-paper'

const StoreHeaderSkeleton = () => {
    const theme = useAppTheme();
  return (
      <Surface style={[styles.bannerContainer, { 
        // backgroundColor: theme.colors.surfaceDisabled,
        alignItems: "center",
        justifyContent: "center"
      }]}>
        <ActivityIndicator size="large" color={theme.colors.secondary} />
      </Surface>
    
  )
}

export default StoreHeaderSkeleton

const styles = StyleSheet.create({
      bannerContainer: {
    height: 180,
    borderRadius: 8,
    overflow: "hidden",
    marginBottom: 12,
  }
})