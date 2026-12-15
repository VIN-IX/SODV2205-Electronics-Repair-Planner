import { useState } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import Icon from '@expo/vector-icons/MaterialCommunityIcons';
import { GuidePhoto, Header, Notice, Page, Tap } from '../components/Common';
import { searchRepairs } from '../api/repairs';
import { publicGuide } from '../api/publicGuides';
import useRequest from '../hooks/useRequest';
import { color, ui } from '../theme';

function RepairCard({ item, onPress }) {
  // The XML index has no thumbnails. Reuse each loaded preview on the detail screen.
  const { data } = useRequest(publicGuide, item, item.source === 'iFixit public index');
  const credit = data?.author || item.author;
  return (
    <Tap style={[ui.row, ui.panel, styles.card]} onPress={onPress}>
      <GuidePhoto uri={item.image || data?.image} />
      <View style={{ flex: 1, gap: 5 }}>
        <Text style={ui.label}>{item.title}</Text>
        <Text style={ui.note} numberOfLines={2}>{credit ? 'iFixit · ' + credit : 'iFixit guide'}</Text>
      </View>
      <Icon name="chevron-right" color={color.green} size={24} />
    </Tap>
  );
}

export default function MatchesScreen({ navigation, route }) {
  const { query } = route.params;
  const { data, error, loading, retry } = useRequest(searchRepairs, query);
  const [limit, setLimit] = useState(5);
  const matches = data || [];
  return (
    <Page>
      <Header title="Matching repairs" navigation={navigation} />
      <FlatList contentContainerStyle={ui.body} data={matches.slice(0, limit)}
        keyExtractor={item => item.id} initialNumToRender={5}
        renderItem={({ item }) => (
          <RepairCard item={item} onPress={() => navigation.navigate('Checklist', { item })} />
        )}
        ListHeaderComponent={
          <View style={styles.top}>
            <Text style={ui.title}>{query}</Text>
            {matches.length > 0 && (
              <>
                <Text style={ui.text}>Choose the guide for your exact model.</Text>
                <View style={[ui.row, { marginTop: 12 }]}>
                  <Text style={[ui.note, styles.count]}>{matches.length} {matches.length === 1 ? 'guide' : 'guides'}</Text>
                  <Text style={ui.note}>{matches[0].source}</Text>
                </View>
              </>
            )}
          </View>
        }
        ListEmptyComponent={loading
          ? <Notice loading title="Finding repairs…" message="The first search may take a few seconds while the guide index loads." />
          : error
            ? <Notice title="Couldn’t load repairs" message={error} onPress={retry} />
            : <Notice title="No matching repairs" message="Try fewer words or check the device model."
                label="Edit search" onPress={navigation.goBack} />}
        ListFooterComponent={matches.length > limit &&
          <Tap style={styles.more} onPress={() => setLimit(limit + 5)}>
            <Text style={ui.link}>Show more guides</Text>
          </Tap>}
      />
    </Page>
  );
}

const styles = StyleSheet.create({
  card: { padding: 10, paddingRight: 8, gap: 12, marginBottom: 12 },
  top: { gap: 5, marginVertical: 15 },
  count: { paddingVertical: 5, paddingHorizontal: 10, backgroundColor: color.mint,
    borderRadius: 16, color: color.green },
  more: { paddingVertical: 16, alignItems: 'center' },
});
