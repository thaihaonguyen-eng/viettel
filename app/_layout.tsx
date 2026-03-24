import { JobProvider } from "@/components/context/JobContext";
import { Stack } from "expo-router";
export default function RootLayout() {
  return (
    // Lệnh này sẽ tắt cái chữ recruitment mặc định đi
    <JobProvider>
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(tabs)" /> 
      <Stack.Screen name="recruitment" options={{headerShown: false}} />
      <Stack.Screen name="detailjob" options={{headerShown: false}} />
    </Stack>
    </JobProvider>
  );
  
    
  
}