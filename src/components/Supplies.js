import { View, Text, StyleSheet } from 'react-native';
import Icon from '@expo/vector-icons/MaterialCommunityIcons';
import { Tap, openLink } from './Common';
import { color, ui } from '../theme';

export function CheckRow({ item, checked, toggle }) {
  return (
    <View style={[ui.row, styles.line]}>
      <Tap style={[ui.row, styles.main]} accessibilityRole="checkbox"
        accessibilityState={{ checked }} accessibilityLabel={item.name} onPress={toggle}>
        <View style={[styles.square, checked && styles.filled]}>
          {checked && <Icon name="check-bold" size={16} color={color.white} />}
        </View>
        <Text style={[ui.label, styles.name, checked && styles.done]}>{item.name}</Text>
      </Tap>
      {item.url && (
        <Tap onPress={() => openLink(item.url)} style={styles.iconButton}
          accessibilityLabel={'View ' + item.name + ' options'}>
          <Icon name="arrow-top-right" size={21} color={color.green} />
        </Tap>
      )}
    </View>
  );
}

export function Options({ title, items }) {
  if (!items.length) return null;
  return (
    <View style={{ marginTop: 19 }}>
      <Text style={[ui.label, { marginBottom: 8 }]}>{title}</Text>
      <View style={ui.panel}>
        {items.map(item => (
          <Tap key={item.id} onPress={() => openLink(item.url)} style={[ui.row, styles.line, styles.option]}>
            <Text style={[ui.note, styles.name, { color: color.green }]}>{item.name}</Text>
            <Icon name="arrow-top-right" size={19} color={color.green} />
          </Tap>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  line: { paddingLeft: 15, minHeight: 55, borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: color.line },
  main: { flex: 1, paddingVertical: 15, gap: 12 },
  square: { width: 23, height: 23, borderRadius: 7, borderWidth: 1.5, borderColor: '#8FA69A',
    alignItems: 'center', justifyContent: 'center' },
  filled: { backgroundColor: color.green, borderColor: color.green },
  name: { flex: 1 },
  done: { color: color.grey, textDecorationLine: 'line-through' },
  iconButton: { padding: 13 },
  option: { paddingRight: 13, paddingVertical: 12 },
});
