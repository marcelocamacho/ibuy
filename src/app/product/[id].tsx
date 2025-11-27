import { useLocalSearchParams } from "expo-router";
import { Text, View } from "react-native";

export default function Product(){
    const {id} = useLocalSearchParams()
    return (
        <View style={{flex:1}}>
            <Text> Produto {id}</Text>
        </View>
    )
}