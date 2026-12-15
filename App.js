import { useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';
import Icon from '@expo/vector-icons/MaterialCommunityIcons';
import { SpaceGrotesk_700Bold } from '@expo-google-fonts/space-grotesk/700Bold';
import { Manrope_500Medium } from '@expo-google-fonts/manrope/500Medium';
import { Manrope_700Bold } from '@expo-google-fonts/manrope/700Bold';
import SearchScreen from './src/screens/SearchScreen';
import MatchesScreen from './src/screens/MatchesScreen';
import ChecklistScreen from './src/screens/ChecklistScreen';
import { color } from './src/theme';

const Stack = createNativeStackNavigator();
const theme = { ...DefaultTheme, colors: { ...DefaultTheme.colors, background: color.paper } };

export default function App() {
  const [checks, setChecks] = useState({});
  const [loaded, error] = useFonts({
    SpaceBold: SpaceGrotesk_700Bold, ManropeMedium: Manrope_500Medium,
    ManropeBold: Manrope_700Bold, ...Icon.font,
  });

  // Keep each checklist when navigating back. Closing the app clears the session.
  function toggle(guideId, itemId) {
    setChecks(previous => {
      const current = previous[guideId] || {};
      return { ...previous, [guideId]: { ...current, [itemId]: !current[itemId] } };
    });
  }

  if (!loaded && !error) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', backgroundColor: color.paper }}>
        <ActivityIndicator size="large" color={color.green} />
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <NavigationContainer theme={theme}>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Search" component={SearchScreen} />
          <Stack.Screen name="Matches" component={MatchesScreen} />
          <Stack.Screen name="Checklist">
            {props => {
              const id = props.route.params.item.id;
              return (
                <ChecklistScreen {...props} checked={checks[id] || {}}
                  toggle={itemId => toggle(id, itemId)} />
              );
            }}
          </Stack.Screen>
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
