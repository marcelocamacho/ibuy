import { Link, router, useLocalSearchParams } from "expo-router"
import { Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native"
export default function SingUp(){


    const { name } = useLocalSearchParams()

    function back(){
        if(!router.canGoBack()){
            return Alert.alert("Não é possível voltar!")
        }
        router.back()
    }
    return (
        <View style={styles.container}>
            <Text> Olá {name} !</Text>
            <Text style={styles.title}>Criar conta</Text>
            <Link href="/" style={styles.back}>Voltar</Link>

            <TouchableOpacity onPress={back}>
                <Text>Voltar</Text>
            </TouchableOpacity>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {flex:1, justifyContent: 'center', alignItems: 'center', gap: 20, backgroundColor:"#CCC"},
    title:{fontSize: 22, fontWeight:'bold'},
    back:{fontSize: 22, fontWeight:'semibold'}
})