import { Stack } from "expo-router";

export default function Layout() {
    return (
        <Stack screenOptions={{}}>
            <Stack.Screen name="index" />
            <Stack.Screen name="sign-up" />
        </Stack>
    )
}