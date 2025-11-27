import { DrawerToggleButton } from "@react-navigation/drawer"
import { router } from "expo-router"
import { StyleSheet, Text, TouchableOpacity, View } from "react-native"
export default function Index() {

    function sigUp() {
        router.replace('/sign-up')
    }

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <DrawerToggleButton />
            </View>
         
            <TouchableOpacity style={styles.button}  onPress={sigUp}>
                <Text style={styles.label}>Criar conta</Text>
            </TouchableOpacity>

        </View>
    )
}

const styles = StyleSheet.create({
    container: { flex: 1, alignItems: 'center', gap: 20 ,padding: 32},
    title: { fontSize: 22, fontWeight: 'bold' },
    label: { fontSize: 22, fontWeight: 'bold', color: '#fff' },
    button: {
        backgroundColor: '#000',
        paddingHorizontal: 32,
        paddingVertical: 10,
        borderRadius: 8
    },
    header:{
        flexDirection: "row",
        width: "100%",
        justifyContent:"flex-end",
        marginTop: 28

    }
})