import { Stack } from "expo-router";
import { AuthProvider } from "../hooks/auth-context";

export default function RootLayout() {
  return (
    <AuthProvider>
      <Stack />
    </AuthProvider>
  );
}
