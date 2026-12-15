import { StyleSheet } from 'react-native';

export const color = {
  paper: '#F6F7F2', ink: '#122F29', green: '#115744', dark: '#0C3E34',
  mint: '#DFF3E7', lime: '#D2F785', amber: '#FFBD76', grey: '#516963',
  line: '#DCE4DB', white: '#FFFFFF', error: '#9B3D26',
};
export const font = { display: 'SpaceBold', body: 'ManropeMedium', bold: 'ManropeBold' };
export const ui = StyleSheet.create({
  screen: { flex: 1, backgroundColor: color.paper, alignItems: 'center' },
  width: { width: '100%', maxWidth: 650, flex: 1 },
  body: { paddingHorizontal: 20, paddingBottom: 38 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  title: { fontFamily: font.display, fontSize: 31, lineHeight: 37, color: color.ink, letterSpacing: -1 },
  heading: { fontFamily: font.display, fontSize: 20, lineHeight: 27, color: color.ink, letterSpacing: -0.4 },
  label: { fontFamily: font.bold, color: color.ink, fontSize: 15 },
  text: { fontFamily: font.body, color: color.grey, fontSize: 15, lineHeight: 22 },
  note: { fontFamily: font.body, color: color.grey, fontSize: 13, lineHeight: 19 },
  panel: { borderRadius: 18, backgroundColor: color.white, borderWidth: 1, borderColor: color.line },
  field: { padding: 12, backgroundColor: color.white, borderRadius: 14, borderWidth: 1.5, borderColor: '#BBCDC4' },
  input: { fontFamily: font.body, color: color.ink, fontSize: 16, padding: 0, minHeight: 30, minWidth: 0, flex: 1 },
  link: { color: color.green, textDecorationLine: 'underline', fontFamily: font.bold },
});
