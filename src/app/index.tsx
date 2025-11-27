import { Link, router } from "expo-router"
import { StyleSheet, Text, TouchableOpacity, View } from "react-native"
export default function Index() {

    function sigUp() {
        router.replace('/sign-up')
    }

    return (
        <View style={styles.container}>
            <Link href="/sign-up" style={styles.title}>Entrar</Link>

            <Link href="/sign-up" asChild>
                <TouchableOpacity style={styles.button}>
                    <Text style={styles.label}>Criar conta</Text>
                </TouchableOpacity>
            </Link>

            <TouchableOpacity  onPress={sigUp}>
                <Text style={styles.title}>Ainda não tenho uma conta</Text>
            </TouchableOpacity>

            <Link href={{pathname: "/sign-up", params:{name: "Marcelo"}}}>Enviar parametro</Link>

            <Link href="/product/7">Enviar path param de forma dinâmica</Link>
            
            <Link href={{pathname: "/home", params:{id: 7}}}>Ir para Home</Link>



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