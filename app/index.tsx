import { Redirect } from 'expo-router';

export default function Index() {
  // TODO: Check authentication state
  // For now, redirect to tabs (home feed)
  return <Redirect href="/(tabs)" />;
}
