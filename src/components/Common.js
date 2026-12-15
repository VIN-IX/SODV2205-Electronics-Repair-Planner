import { useState } from 'react';
import { View, Text, Pressable, StyleSheet, ActivityIndicator, Image, Linking, Alert } from 'react-native';
import Icon from '@expo/vector-icons/MaterialCommunityIcons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { color, font, ui } from '../theme';

export function Page({ children }) {
  return <SafeAreaView style={ui.screen}><View style={ui.width}>{children}</View></SafeAreaView>;
}

export function Tap({ children, style, ...props }) {
  return (
    <Pressable accessibilityRole="button" {...props}
      style={({ pressed }) => [style, pressed && { opacity: 0.65 }]}>
      {children}
    </Pressable>
  );
}

export function Action({ title, onPress, icon = 'arrow-right', style }) {
  return (
    <Tap style={[styles.button, ui.row, style]} onPress={onPress}>
      <Text style={styles.buttonText}>{title}</Text>
      <Icon name={icon} size={21} color={color.lime} />
    </Tap>
  );
}

export function Header({ title, navigation, right }) {
  return (
    <View style={[ui.row, styles.header]}>
      {navigation ? (
        <Tap onPress={navigation.goBack} style={styles.back} accessibilityLabel="Go back">
          <Icon name="arrow-left" color={color.ink} size={23} />
        </Tap>
      ) : (
        <View style={styles.logo}><Icon name="hammer-wrench" size={22} color={color.lime} /></View>
      )}
      <Text style={styles.brand}>{title}</Text>
      {right}
    </View>
  );
}

export function openLink(url) {
  Linking.openURL(url).catch(() => Alert.alert('Could not open this link', 'Please check your browser settings.'));
}

export function GuidePhoto({ uri, style }) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  return (
    <View style={[styles.photo, style]}>
      {!loaded && <Icon name="tools" color={color.green} size={30} />}
      {uri && !failed && (
        <Image source={{ uri }} resizeMode="cover" style={StyleSheet.absoluteFill}
          onLoad={() => setLoaded(true)} onError={() => setFailed(true)} />
      )}
    </View>
  );
}

export function Notice({ loading, title, message, onPress, label = 'Try again' }) {
  return (
    <View style={styles.notice}>
      {loading
        ? <ActivityIndicator size="large" color={color.green} />
        : <Icon name="magnify" size={40} color={color.green} />}
      <Text style={[ui.heading, styles.center]}>{title}</Text>
      <Text style={[ui.text, styles.center]}>{message}</Text>
      {onPress && <Action title={label} onPress={onPress} style={{ marginTop: 12 }} />}
    </View>
  );
}

const styles = StyleSheet.create({
  header: { paddingHorizontal: 20, paddingVertical: 15, minHeight: 74 },
  logo: { backgroundColor: color.dark, borderRadius: 12, padding: 9 },
  brand: { fontFamily: font.display, color: color.ink, fontSize: 18, letterSpacing: -0.6, flex: 1 },
  back: { width: 42, height: 42, alignItems: 'center', justifyContent: 'center',
    borderRadius: 21, borderWidth: 1, borderColor: color.line, backgroundColor: color.white },
  button: { justifyContent: 'center', paddingVertical: 15, paddingHorizontal: 18, minHeight: 54,
    borderRadius: 15, backgroundColor: color.green },
  buttonText: { fontFamily: font.bold, color: color.white, fontSize: 16, flexShrink: 1 },
  photo: { width: 94, height: 92, borderRadius: 13, overflow: 'hidden',
    alignItems: 'center', justifyContent: 'center', backgroundColor: color.mint },
  notice: { paddingHorizontal: 25, paddingVertical: 60, alignItems: 'center', gap: 10 },
  center: { textAlign: 'center' },
});
