import { useAppTheme } from '@/hooks/useAppTheme';
import { StyleSheet, Text, View } from 'react-native';
export default function CategoriesScreen() {
  const theme = useAppTheme()
  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Text style={{ color: theme.colors.onBackground }}>Categories</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
