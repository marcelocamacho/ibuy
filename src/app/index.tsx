import { Link } from "expo-router"
import { StyleSheet, Text, TouchableOpacity, View } from "react-native"
export default function Index() {
    return (
        <View style={styles.container}>
            <Link href="/sign-up" style={styles.title}>Entrar</Link>

            <Link href="/sign-up" asChild>
                <TouchableOpacity style={styles.button}>
                    <Text style={styles.label}>Criar conta</Text>
                </TouchableOpacity>
            </Link>
            
        </View>
    )
}

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 20 },
    title: { fontSize: 22, fontWeight: 'bold' },
    label: { fontSize: 22, fontWeight: 'bold', color: '#fff' },
    button: {
        backgroundColor: '#000',
        paddingHorizontal: 32,
        paddingVertical: 10,
        borderRadius: 8
    }
})