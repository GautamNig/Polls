import { Stack } from "expo-router";

export default function RootLayout() {
  return <Stack />;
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