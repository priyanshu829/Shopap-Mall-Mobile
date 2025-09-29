import { useAppTheme } from '@/hooks/useAppTheme';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Alert,
  Linking,
  StatusBar,
  StyleSheet,
  View,
} from 'react-native';
import {
  Appbar,
  Button,
  Card,
  Snackbar,
  Text
} from 'react-native-paper';

export default function ScanQRScreen() {
  const router = useRouter();
  const theme = useAppTheme();
  const styles = createStyles(theme);

  const [permission, requestPermission] = useCameraPermissions();
  const [isScanning, setIsScanning] = useState(false);
  const [snackbarVisible, setSnackbarVisible] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');

  // Function to extract path from URL and navigate
  const handleUrlNavigation = (url: string) => {
    try {
      const urlObj = new URL(url);
      const pathname = urlObj.pathname;
      const search = urlObj.search;
      const fullPath = pathname + search;

      router.push({
        pathname: fullPath,
        params: {},
        modal: false // if using modal config
      });


      showSnackbar(`Navigating to: ${fullPath}`);
    } catch (error) {
      console.log('Invalid URL, treating as plain text:', error);
      showSnackbar('Invalid URL format');

      // Restart scanning after error
      setTimeout(() => {
        setIsScanning(true);
      }, 2000);
    }
  };

  // Function to open URL in external browser
  const openExternalUrl = async (url: string) => {
    try {
      const supported = await Linking.canOpenURL(url);
      if (supported) {
        await Linking.openURL(url);
        showSnackbar('Opening URL in browser...');
      } else {
        showSnackbar('Cannot open this URL');
        // Restart scanning after error
        setTimeout(() => {
          setIsScanning(true);
        }, 2000);
      }
    } catch (error) {
      showSnackbar('Failed to open URL');
      // Restart scanning after error
      setTimeout(() => {
        setIsScanning(true);
      }, 2000);
    }
  };

  const handleBarCodeScanned = ({ data }: { data: string }) => {
    if (!isScanning) return;

    // Stop scanning immediately
    setIsScanning(false);

    // Check if it's a URL and handle navigation
    if (data.startsWith('http://') || data.startsWith('https://')) {
      showSnackbar('QR Code scanned! Redirecting...');

      // Small delay to show the snackbar, then navigate
      setTimeout(() => {
        handleUrlNavigation(data);
      }, 500);
    } else {
      // For non-URL content, show message and restart scanning
      showSnackbar('QR Code scanned! Not a URL.');

      // Restart scanning after a delay
      setTimeout(() => {
        setIsScanning(true);
      }, 2000);
    }
  };

  const startScanning = () => {
    if (!permission) {
      return;
    }

    if (!permission.granted) {
      Alert.alert(
        'Camera Permission Required',
        'Please allow camera access to scan QR codes.',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Grant Permission', onPress: requestPermission }
        ]
      );
      return;
    }

    setIsScanning(true);
  };

  const stopScanning = () => {
    setIsScanning(false);
  };

  const showSnackbar = (message: string) => {
    setSnackbarMessage(message);
    setSnackbarVisible(true);
  };

  const handleBackPress = () => {
    if (isScanning) {
      setIsScanning(false);
    }
    router.back();
  };

  const renderStartView = () => (
    <View style={styles.centerContainer}>
      <MaterialCommunityIcons
        name="qrcode-scan"
        size={80}
        color={theme.colors.primary}
        style={styles.icon}
      />
      <Text variant="headlineSmall" style={styles.title}>
        Scan QR Code
      </Text>
      <Text variant="bodyLarge" style={styles.subtitle}>
        Tap the button below to start scanning
      </Text>
      <Button
        mode="contained"
        onPress={startScanning}
        style={styles.startButton}
        contentStyle={styles.buttonContent}
        labelStyle={styles.buttonLabel}
      >
        Start Scanning
      </Button>
    </View>
  );

  const renderCameraView = () => (
    <View style={styles.cameraContainer}>
      <CameraView
        style={styles.camera}
        facing="back"
        onBarcodeScanned={handleBarCodeScanned}
        barcodeScannerSettings={{
          barcodeTypes: ['qr'],
        }}
      />
      {/* Dark overlay */}


      {/* Scanning frame */}
      <View style={styles.scanningFrame}>
        <View style={styles.scanningBox}>
          {/* Corner indicators */}
          <View style={[styles.corner, styles.topLeft]} />
          <View style={[styles.corner, styles.topRight]} />
          <View style={[styles.corner, styles.bottomLeft]} />
          <View style={[styles.corner, styles.bottomRight]} />

          {/* Scanning line animation */}
          <View style={styles.scanningLine} />
        </View>
      </View>

      {/* Instructions */}
      <View style={styles.instructionsContainer}>
        <Card style={styles.instructionsCard}>
          <Card.Content style={styles.instructionsContent}>
            <Text variant="bodyLarge" style={styles.instructionsText}>
              Position the QR code within the frame
            </Text>
            <Text variant="bodySmall" style={[styles.instructionsText, { marginTop: 4, opacity: 0.8 }]}>
              URLs will redirect automatically
            </Text>
          </Card.Content>
        </Card>
      </View>

      {/* Stop button */}
      <View style={styles.stopButtonContainer}>
        <Button
          mode="contained"
          onPress={stopScanning}
          style={styles.stopButton}
          contentStyle={styles.stopButtonContent}
          labelStyle={styles.stopButtonLabel}
          buttonColor={theme.colors.surface}
          textColor={theme.colors.onSurface}
        >
          Stop Scanning
        </Button>
      </View>
    </View>
  );

  const renderPermissionView = () => (
    <View style={styles.centerContainer}>
      <MaterialCommunityIcons
        name="camera-off"
        size={64}
        color={theme.colors.error}
        style={styles.icon}
      />
      <Text variant="headlineSmall" style={styles.title}>
        Camera Permission Required
      </Text>
      <Text variant="bodyLarge" style={styles.subtitle}>
        Please allow camera access to scan QR codes
      </Text>
      <Button
        mode="contained"
        onPress={requestPermission}
        style={styles.startButton}
        contentStyle={styles.buttonContent}
        labelStyle={styles.buttonLabel}
      >
        Grant Permission
      </Button>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000" />

      {/* Header */}
      <Appbar.Header style={styles.header}>
        <Appbar.BackAction onPress={handleBackPress} iconColor="#fff" />
        <Appbar.Content
          title="Scan QR Code"
          titleStyle={styles.headerTitle}
        />
      </Appbar.Header>

      {/* Main Content */}
      <View style={styles.content}>
        {!permission && renderPermissionView()}
        {permission && !permission.granted && renderPermissionView()}
        {permission && permission.granted && !isScanning && renderStartView()}
        {permission && permission.granted && isScanning && renderCameraView()}
      </View>

      {/* Snackbar for feedback */}
      <Snackbar
        visible={snackbarVisible}
        onDismiss={() => setSnackbarVisible(false)}
        duration={3000}
        style={styles.snackbar}
      >
        {snackbarMessage}
      </Snackbar>
    </View>
  );
}


const createStyles = (theme: any) =>
  StyleSheet.create({
    container: { flex: 1, backgroundColor: '#000' },
    header: { backgroundColor: 'rgba(0, 0, 0, 0.8)', elevation: 0, shadowOpacity: 0 },
    headerTitle: { color: '#fff', fontSize: 18, fontWeight: '600' },
    content: { flex: 1 },
    centerContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: theme.spacing.xl, backgroundColor: '#000' },
    icon: { marginBottom: theme.spacing.lg },
    title: { color: '#fff', marginBottom: theme.spacing.md, textAlign: 'center' },
    subtitle: { color: '#ccc', textAlign: 'center', lineHeight: 24, marginBottom: theme.spacing.xl },
    startButton: { borderRadius: theme.borderRadius.medium, minWidth: 160 },
    buttonContent: { height: 48, paddingHorizontal: theme.spacing.xl },
    buttonLabel: { fontSize: 16, fontWeight: '600' },
    cameraContainer: { flex: 1 },
    camera: { flex: 1 },
    overlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0, 0, 0, 0.5)' },
    scanningFrame: { ...StyleSheet.absoluteFillObject, justifyContent: 'center', alignItems: 'center' },
    scanningBox: { width: 280, height: 280, position: 'relative' },
    corner: { position: 'absolute', width: 40, height: 40, borderColor: theme.colors.primary, borderWidth: 4 },
    topLeft: { top: -2, left: -2, borderRightWidth: 0, borderBottomWidth: 0, borderTopLeftRadius: 16 },
    topRight: { top: -2, right: -2, borderLeftWidth: 0, borderBottomWidth: 0, borderTopRightRadius: 16 },
    bottomLeft: { bottom: -2, left: -2, borderRightWidth: 0, borderTopWidth: 0, borderBottomLeftRadius: 16 },
    bottomRight: { bottom: -2, right: -2, borderLeftWidth: 0, borderTopWidth: 0, borderBottomRightRadius: 16 },
    scanningLine: { position: 'absolute', top: 0, left: 0, right: 0, height: 2, backgroundColor: theme.colors.primary, opacity: 0.8 },
    instructionsContainer: { position: 'absolute', bottom: 140, left: theme.spacing.md, right: theme.spacing.md },
    instructionsCard: { backgroundColor: 'rgba(0, 0, 0, 0.8)', borderRadius: theme.borderRadius.large },
    instructionsContent: { paddingVertical: theme.spacing.md },
    instructionsText: { color: '#fff', textAlign: 'center' },
    stopButtonContainer: { position: 'absolute', bottom: 40, alignSelf: 'center' },
    stopButton: { borderRadius: 24 },
    stopButtonContent: { height: 48, paddingHorizontal: theme.spacing.lg },
    stopButtonLabel: { fontWeight: '600' },
    snackbar: { marginBottom: theme.spacing.md },
  });

// const createStyles = (theme: any) =>
//   StyleSheet.create({
//     container: {
//       flex: 1,
//       backgroundColor: '#000',
//     },
//     header: {
//       backgroundColor: 'rgba(0, 0, 0, 0.8)',
//       elevation: 0,
//       shadowOpacity: 0,
//     },
//     headerTitle: {
//       color: '#fff',
//       fontSize: 18,
//       fontWeight: '600',
//     },
//     content: {
//       flex: 1,
//     },
//     centerContainer: {
//       flex: 1,
//       justifyContent: 'center',
//       alignItems: 'center',
//       paddingHorizontal: theme.spacing.xl,
//       backgroundColor: '#000',
//     },
//     icon: {
//       marginBottom: theme.spacing.lg,
//     },
//     title: {
//       color: '#fff',
//       marginBottom: theme.spacing.md,
//       textAlign: 'center',
//     },
//     subtitle: {
//       color: '#ccc',
//       textAlign: 'center',
//       lineHeight: 24,
//       marginBottom: theme.spacing.xl,
//     },
//     startButton: {
//       borderRadius: theme.borderRadius.medium,
//       minWidth: 160,
//     },
//     buttonContent: {
//       height: 48,
//       paddingHorizontal: theme.spacing.xl,
//     },
//     buttonLabel: {
//       fontSize: 16,
//       fontWeight: '600',
//     },
//     cameraContainer: {
//       flex: 1,
//     },
//     camera: {
//       flex: 1,
//     },
//     overlay: {
//       ...StyleSheet.absoluteFillObject,
//       backgroundColor: 'rgba(0, 0, 0, 0.5)',
//     },
//     scanningFrame: {
//       ...StyleSheet.absoluteFillObject,
//       justifyContent: 'center',
//       alignItems: 'center',
//     },
//     scanningBox: {
//       width: 280,
//       height: 280,
//       position: 'relative',
//     },
//     corner: {
//       position: 'absolute',
//       width: 40,
//       height: 40,
//       borderColor: theme.colors.primary,
//       borderWidth: 4,
//     },
//     topLeft: {
//       top: -2,
//       left: -2,
//       borderRightWidth: 0,
//       borderBottomWidth: 0,
//       borderTopLeftRadius: 16,
//     },
//     topRight: {
//       top: -2,
//       right: -2,
//       borderLeftWidth: 0,
//       borderBottomWidth: 0,
//       borderTopRightRadius: 16,
//     },
//     bottomLeft: {
//       bottom: -2,
//       left: -2,
//       borderRightWidth: 0,
//       borderTopWidth: 0,
//       borderBottomLeftRadius: 16,
//     },
//     bottomRight: {
//       bottom: -2,
//       right: -2,
//       borderLeftWidth: 0,
//       borderTopWidth: 0,
//       borderBottomRightRadius: 16,
//     },
//     scanningLine: {
//       position: 'absolute',
//       top: 0,
//       left: 0,
//       right: 0,
//       height: 2,
//       backgroundColor: theme.colors.primary,
//       opacity: 0.8,
//     },
//     instructionsContainer: {
//       position: 'absolute',
//       bottom: 140,
//       left: theme.spacing.md,
//       right: theme.spacing.md,
//     },
//     instructionsCard: {
//       backgroundColor: 'rgba(0, 0, 0, 0.8)',
//       borderRadius: theme.borderRadius.large,
//     },
//     instructionsContent: {
//       paddingVertical: theme.spacing.md,
//     },
//     instructionsText: {
//       color: '#fff',
//       textAlign: 'center',
//     },
//     stopButtonContainer: {
//       position: 'absolute',
//       bottom: 40,
//       alignSelf: 'center',
//     },
//     stopButton: {
//       borderRadius: 24,
//     },
//     stopButtonContent: {
//       height: 48,
//       paddingHorizontal: theme.spacing.lg,
//     },
//     stopButtonLabel: {
//       fontWeight: '600',
//     },
//     snackbar: {
//       marginBottom: theme.spacing.md,
//     },
//   });