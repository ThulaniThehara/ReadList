import {
  Fraunces_400Regular,
  Fraunces_400Regular_Italic,
} from '@expo-google-fonts/fraunces';
import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
} from '@expo-google-fonts/inter';
import { useFonts } from 'expo-font';
import { StatusBar } from 'expo-status-bar';
import { Provider } from 'react-redux';

import { store } from './src/app/store';
import { RootNavigator } from './src/navigation/RootNavigator';
import { LoadingView } from './src/shared/components/LoadingView';

export default function App() {
  const [fontsLoaded, fontError] = useFonts({
    Fraunces_400Regular,
    Fraunces_400Regular_Italic,
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
  });

  if (!fontsLoaded && !fontError) {
    return <LoadingView message="Opening the reading room…" />;
  }

  return (
    <Provider store={store}>
      <RootNavigator />
      <StatusBar style="dark" />
    </Provider>
  );
}
