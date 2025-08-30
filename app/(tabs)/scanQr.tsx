import { StyleSheet, Text, View } from 'react-native';

export default function ScanQrScreen() {
  return (
    <View style={styles.container}>
      <Text>Scan QR</Text>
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
