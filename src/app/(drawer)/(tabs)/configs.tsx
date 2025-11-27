import { router } from "expo-router"
import { StyleSheet, Text, TouchableOpacity, View } from "react-native"
export default function Products() {

    return (
        <View style={styles.container}>

            <Text style={styles.title}>Lista de Produtos</Text>

            <TouchableOpacity onPress={()=> router.navigate('/product/7')} activeOpacity={.8}>
                <Text>Abrir Produto</Text>
            </TouchableOpacity>
 
        
        </View>
    )
}

const styles = StyleSheet.create({
    container: { flex: 1, alignItems: 'center', gap: 20, justifyContent: "center" },
    title: { fontSize: 22, fontWeight: 'bold' },

})