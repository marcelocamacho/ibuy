import { router } from "expo-router"
import { StyleSheet, Text, TouchableOpacity, View } from "react-native"
export default function Index() {

    function sigUp() {
        router.navigate('/sign-up')
    }

    function sigIn() {
        router.navigate("/(drawer)/configs")
    }

    return (
        <View style={styles.container}>

            <TouchableOpacity style={styles.button} onPress={sigIn}>
                <Text style={styles.label}>Entrar</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.button} onPress={sigUp}>
                <Text style={styles.label}>Criar conta</Text>
            </TouchableOpacity>

        </View>
    )
}

const styles = StyleSheet.create({
    container: { flex: 1, alignItems: 'center', gap: 20, justifyContent: "center" },
    title: { fontSize: 22, fontWeight: 'bold' },
    label: { fontSize: 22, fontWeight: 'bold', color: '#fff' },
    button: {
        backgroundColor: '#000',
        paddingHorizontal: 32,
        paddingVertical: 10,
        borderRadius: 8
    },
})