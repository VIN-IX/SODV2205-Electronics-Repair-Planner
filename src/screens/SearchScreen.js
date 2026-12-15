import { useState } from 'react';
import { View, Text, TextInput, ScrollView, StyleSheet, Keyboard, useWindowDimensions } from 'react-native';
import Icon from '@expo/vector-icons/MaterialCommunityIcons';
import { Action, Header, Page, Tap, openLink } from '../components/Common';
import Controller from '../components/Controller';
import { setSessionKey } from '../api/repairs';
import { color, font, ui } from '../theme';

// These shortcuts submit search text. Every result comes from the network.
const examples = [
  ['Joy-Con joystick', 'gamepad-variant-outline', color.mint],
  ['iPhone 13 battery', 'cellphone', '#FFE9CB'],
  ['MacBook Air fan', 'laptop', '#E3E8FA'],
];

function AccessPanel({ close }) {
  const [value, setValue] = useState('');
  return (
    <View style={[ui.panel, styles.access]}>
      <Text style={ui.heading}>iFixit access</Text>
      <Text style={ui.note}>The public guide index works without a key. You can also use a read-only API key for this session.</Text>
      <TextInput style={[ui.field, { fontSize: 16 }]} secureTextEntry autoCorrect={false}
        autoCapitalize="none" value={value} onChangeText={setValue} placeholder="Read-only key"
        accessibilityLabel="Read-only iFixit key" placeholderTextColor={color.grey} />
      <Action title={value.trim() ? 'Use for this session' : 'Continue without a key'}
        onPress={() => { setSessionKey(value); close(); }} />
      <Tap onPress={() => openLink('https://www.ifixit.com/User/api_keys')}>
        <Text style={[ui.note, ui.link]}>Get a key from iFixit</Text>
      </Tap>
    </View>
  );
}

export default function SearchScreen({ navigation }) {
  const [query, setQuery] = useState('');
  const [error, setError] = useState('');
  const [access, setAccess] = useState(false);
  const [focused, setFocused] = useState(false);
  const { width } = useWindowDimensions();

  function search(value) {
    const clean = value.trim().replace(/\s+/g, ' ');
    if (!/[a-z0-9]{2}/i.test(clean)) {
      setError('Enter a device or part, such as a phone model.');
      return;
    }
    Keyboard.dismiss();
    setQuery(clean);
    setError('');
    navigation.navigate('Matches', { query: clean });
  }

  return (
    <Page>
      <Header title="Electronics Repair Planner" right={
        <Tap onPress={() => setAccess(!access)} hitSlop={10} accessibilityLabel="iFixit access">
          <Icon name={access ? 'close' : 'key-outline'} size={22} color={color.grey} />
        </Tap>
      }/>
      <ScrollView contentContainerStyle={ui.body} keyboardShouldPersistTaps="handled">
        {access && <AccessPanel close={() => setAccess(false)} />}
        <View style={styles.hero}>
          <View style={[styles.art, width < 360 && { height: 96 }]}><Controller /></View>
          <Text style={[styles.headline, width < 360 && { fontSize: 33, lineHeight: 36 }]}>
            Find a{'\n'}<Text style={{ color: color.lime }}>repair.</Text>
          </Text>
          <Text style={styles.caption}>Check the time, tools and parts you need before you open your device.</Text>
        </View>
        <Text style={[ui.label, { marginBottom: 8 }]}>Device or repair</Text>
        <View style={[ui.field, ui.row, focused && { borderColor: color.green }]}>
          <Icon name="magnify" size={24} color={color.grey} />
          <TextInput value={query} onChangeText={text => { setQuery(text); setError(''); }}
            onSubmitEditing={() => search(query)} accessibilityLabel="Device or repair"
            onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
            autoCorrect={false} returnKeyType="search" maxLength={85}
            placeholder="Enter a model or part" placeholderTextColor="#6A7E75" style={ui.input} />
          {query.length > 0 && <Tap onPress={() => { setQuery(''); setError(''); }}
            accessibilityLabel="Clear search" hitSlop={8}>
            <Icon name="close-circle" color={color.grey} size={21} />
          </Tap>}
        </View>
        {!!error && <Text accessibilityLiveRegion="polite" style={[ui.note, styles.error]}>{error}</Text>}
        <Action title="Find repairs" onPress={() => search(query)} style={{ marginTop: 12 }} />
        <Text style={[ui.heading, styles.try]}>Try a search</Text>
        <View style={ui.panel}>
          {examples.map(([text, icon, backgroundColor], index) => (
            <Tap key={text} onPress={() => search(text)} style={[ui.row, styles.example, index > 0 && styles.line]}>
              <View style={[styles.smallIcon, { backgroundColor }]}>
                <Icon name={icon} size={22} color={color.ink} />
              </View>
              <Text style={[ui.label, { flex: 1 }]}>{text}</Text>
              <Icon name="arrow-top-right" size={20} color={color.grey} />
            </Tap>
          ))}
        </View>
        <Text style={[ui.note, styles.credit]}>Repair guides from iFixit and its contributors</Text>
      </ScrollView>
    </Page>
  );
}

const styles = StyleSheet.create({
  hero: { backgroundColor: color.dark, borderRadius: 24, padding: 22, marginBottom: 23, overflow: 'hidden' },
  art: { position: 'absolute', width: '49%', height: 114, top: 5, right: 7 },
  headline: { color: color.white, fontFamily: font.display, fontSize: 43, lineHeight: 44, letterSpacing: -1.8, width: '56%' },
  caption: { fontFamily: font.body, fontSize: 15, lineHeight: 21, color: '#E4F3EB', marginTop: 19, maxWidth: 385 },
  try: { marginTop: 25, marginBottom: 11 },
  example: { paddingHorizontal: 14, paddingVertical: 12, gap: 13 },
  line: { borderTopWidth: 1, borderTopColor: color.line },
  smallIcon: { borderRadius: 11, padding: 8 },
  credit: { marginTop: 16, textAlign: 'center' },
  access: { padding: 16, marginBottom: 14, gap: 12 },
  error: { color: color.error, marginTop: 5 },
});
