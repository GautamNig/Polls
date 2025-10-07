import { AntDesign } from '@expo/vector-icons';
import { Link, Stack } from "expo-router";
import AuthProvider from '../providers/AuthProvider';


export default function RootLayout() {

  return (<AuthProvider>
    <Stack>
      <Stack.Screen name="(auth)" options={{ title: 'Login' }} />
      <Stack.Screen name="(protected)" options={{ title: 'Profile', 
                  headerRight: () => (
            <Link href={'/polls/new'}>
              <AntDesign name="plus" size={20} color="gray" />
            </Link>
          ), 
          headerLeft: () => (
            <Link href={'/'}>
              <AntDesign name="home" size={20} color="gray" />
            </Link>
          ),
       }} />
    </Stack>
  </AuthProvider>);
}
// export default function RootLayout() {
//   return (
//     <Tabs>
//       <Tabs.Screen name="index" options={{ headerShown: false }} />
//       <Tabs.Screen name="modal" options={{ presentation: "modal" }} />
//       <Tabs.Screen name="not-found" options={{ title: "Oops!" }} />
//     </Tabs>
//   );
// }