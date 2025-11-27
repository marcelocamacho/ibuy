import { Link } from "expo-router"
import { StyleSheet, Text, View } from "react-native"
export default function SingUp(){
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Criar conta</Text>
            <Link href="/" style={styles.back}>Voltar</Link>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {flex:1, justifyContent: 'center', alignItems: 'center', gap: 20, backgroundColor:"#CCC"},
    title:{fontSize: 22, fontWeight:'bold'},
    back:{fontSize: 22, fontWeight:'semibold'}
})