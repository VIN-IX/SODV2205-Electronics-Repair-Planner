import { useState } from 'react';
import { ScrollView, Text, View, StyleSheet } from 'react-native';
import Icon from '@expo/vector-icons/MaterialCommunityIcons';
import { Action, GuidePhoto, Header, Notice, Page, Tap, openLink } from '../components/Common';
import { CheckRow, Options } from '../components/Supplies';
import PriceCheck from '../components/PriceCheck';
import useRequest from '../hooks/useRequest';
import { getRepair } from '../api/repairs';
import { checklistFor, progressFor, license } from '../api/guideData';
import { color, font, ui } from '../theme';

function Inventory({ guide, checked, toggle }) {
  const [onlyMissing, setOnlyMissing] = useState(false);
  const items = checklistFor(guide);
  const { ready, total, missing } = progressFor(items, checked);
  const visible = onlyMissing ? missing : items;

  if (!total) {
    return <Text style={[ui.text, styles.empty]}>This guide lists no required supplies. Check the original guide before you start.</Text>;
  }

  return (
    <>
      <View style={styles.progress}>
        <View style={ui.row}>
          <Text style={styles.progressText} accessibilityLiveRegion="polite">
            {ready} of {total} ready
          </Text>
          <Text style={styles.remaining}>{missing.length ? missing.length + ' still needed' : 'All checked'}</Text>
        </View>
        <View style={styles.track}>
          <View style={[styles.bar, { width: (100 * ready / total) + '%' }]} />
        </View>
      </View>
      <View style={[ui.row, styles.section]}>
        <Text style={[ui.heading, { flex: 1 }]}>Supplies</Text>
        <View style={[ui.row, styles.tabs]}>
          {['All', 'Still needed'].map((label, i) => {
            const active = onlyMissing === Boolean(i);
            return (
              <Tap key={label} accessibilityState={{ selected: active }}
                onPress={() => setOnlyMissing(Boolean(i))} style={[styles.tab, active && styles.active]}>
                <Text style={[styles.tabText, active && { color: color.white }]}>{label}</Text>
              </Tap>
            );
          })}
        </View>
      </View>
      <View style={[ui.panel, { overflow: 'hidden' }]}>
        {visible.map(item => (
          <CheckRow key={item.id} item={item} checked={!!checked[item.id]} toggle={() => toggle(item.id)} />
        ))}
        {!visible.length && <View style={[ui.row, styles.finished]}>
          <Icon name="checkbox-marked-circle-outline" size={26} color={color.green} />
          <Text style={[ui.label, { flex: 1 }]}>You’ve checked everything on this list.</Text>
        </View>}
      </View>
    </>
  );
}

export default function ChecklistScreen({ navigation, route, checked, toggle }) {
  const { item } = route.params;
  const { data: guide, loading, error, retry } = useRequest(getRepair, item);
  return (
    <Page>
      <Header title="Repair checklist" navigation={navigation} />
      <ScrollView contentContainerStyle={ui.body} keyboardShouldPersistTaps="handled">
        {loading && <Notice loading title="Checking the guide…" message="Looking up tools, parts and timing." />}
        {error && <Notice title="Couldn’t load the guide" message={error} onPress={retry} />}
        {guide && (
          <>
            <View style={[ui.row, styles.intro]}>
              <GuidePhoto uri={guide.image || item.image} style={styles.photo} />
              <View style={{ flex: 1 }}>
                <Text style={[ui.heading, { lineHeight: 23 }]}>{guide.title}</Text>
                <Text style={[ui.note, { marginTop: 4 }]}>{guide.author || 'iFixit community'} · iFixit</Text>
              </View>
            </View>
            <View style={[ui.row, styles.meta]}>
              <View style={ui.row}>
                <Icon name="clock-outline" size={20} color={color.green} />
                <Text style={ui.label}>{guide.time}</Text>
              </View>
              <View style={ui.row}>
                <Icon name="gauge" size={21} color={color.green} />
                <Text style={ui.label}>{guide.difficulty}</Text>
              </View>
            </View>
            <Inventory guide={guide} checked={checked} toggle={toggle} />
            {guide.parts.length > 0 && (
              <Text style={[ui.note, { marginTop: 12 }]}>Some parts are alternatives. Check your model and the original guide before choosing.</Text>
            )}
            <Options title="Part options" items={guide.parts} />
            <Options title="Optional supplies" items={guide.extras} />
            <Options title="Kit options" items={guide.kits} />
            <PriceCheck />
            <Text style={[ui.note, styles.safety]}>Read the original instructions and safety warnings before starting a repair.</Text>
            <Action title="Open original guide" icon="open-in-new" onPress={() => openLink(guide.url)} />
            <View style={styles.footer}>
              <Text style={ui.note}>{guide.source} · {guide.author || 'iFixit community'} and contributors</Text>
              <Tap onPress={() => openLink(license)} hitSlop={5}>
                <Text style={[ui.note, ui.link]}>Adapted under CC BY-NC-SA 3.0</Text>
              </Tap>
            </View>
          </>
        )}
      </ScrollView>
    </Page>
  );
}

const styles = StyleSheet.create({
  intro: { marginTop: 8, gap: 15 },
  photo: { width: 92, height: 86 },
  meta: { marginVertical: 16, gap: 20, flexWrap: 'wrap' },
  progress: { backgroundColor: color.dark, borderRadius: 18, padding: 18 },
  progressText: { fontFamily: font.display, fontSize: 22, color: color.white, flex: 1 },
  remaining: { color: color.lime, fontSize: 13, fontFamily: font.bold },
  track: { marginTop: 12, height: 9, backgroundColor: '#42685A', borderRadius: 8, overflow: 'hidden' },
  bar: { height: '100%', backgroundColor: color.lime, borderRadius: 8 },
  section: { marginTop: 22, marginBottom: 12, flexWrap: 'wrap' },
  tabs: { borderRadius: 15, gap: 0, backgroundColor: '#E5EAE2', padding: 3 },
  tab: { paddingHorizontal: 12, paddingVertical: 9, borderRadius: 12 },
  active: { backgroundColor: color.green },
  tabText: { fontFamily: font.bold, fontSize: 13, color: color.grey },
  empty: { padding: 14, backgroundColor: color.mint, borderRadius: 14 },
  finished: { padding: 17, backgroundColor: color.mint },
  safety: { marginVertical: 16 },
  footer: { alignItems: 'center', paddingTop: 15, gap: 3 },
});
