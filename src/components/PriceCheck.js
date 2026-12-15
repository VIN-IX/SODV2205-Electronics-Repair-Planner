import { useState } from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import Icon from '@expo/vector-icons/MaterialCommunityIcons';
import { Tap } from './Common';
import { priceInCanada } from '../api/guideData';
import { getRate } from '../api/repairs';
import useRequest from '../hooks/useRequest';
import { color, ui } from '../theme';

export default function PriceCheck() {
  const [open, setOpen] = useState(false);
  const [amount, setAmount] = useState('');
  const { data, error, retry, loading } = useRequest(getRate, null, open);
  const converted = priceInCanada(amount, data?.rate);
  return (
    <View style={[ui.panel, styles.box]}>
      <Tap style={ui.row} onPress={() => setOpen(!open)} accessibilityState={{ expanded: open }}>
        <Icon name="swap-horizontal" size={23} color={color.green} />
        <Text style={[ui.label, { flex: 1 }]}>Check a US price</Text>
        <Icon name={open ? 'chevron-up' : 'chevron-down'} size={22} color={color.grey} />
      </Tap>
      {open && (
        <View style={styles.inner}>
          <Text style={ui.note}>Enter a tool or part price in US dollars. Tax and shipping are extra.</Text>
          <View style={[ui.row, ui.field]}>
            <Text style={ui.label}>USD</Text>
            <TextInput style={ui.input} value={amount} onChangeText={setAmount} maxLength={10}
              keyboardType="decimal-pad" placeholder="0.00" placeholderTextColor={color.grey}
              accessibilityLabel="US dollar price" />
          </View>
          {loading && <Text style={ui.note}>Getting the latest exchange rate…</Text>}
          {error && <Tap onPress={retry}><Text style={ui.link}>Rate unavailable. Try again</Text></Tap>}
          {data && <>
            <Text style={ui.heading} accessibilityLiveRegion="polite">
              {converted ? 'CAD $' + converted : amount ? 'Enter a valid price' : 'CAD —'}
            </Text>
            <Text style={ui.note}>1 USD = {data.rate} CAD · Frankfurter · {data.date}</Text>
          </>}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { padding: 16, marginTop: 20 },
  inner: { marginTop: 12, gap: 10 },
});
