import { MaterialIcons } from '@expo/vector-icons'
import { Tabs } from 'expo-router'

export default function TabsLayout() {
    return(
        <Tabs screenOptions={{
            headerShown: false,
            tabBarLabelPosition: 'beside-icon',
            tabBarStyle:{width:"100%", justifyContent: "space-between"}
        }}>
            <Tabs.Screen name='configs' options={{
                tabBarLabel: "Configurações",
                tabBarIcon: ({color, size}) => (
                    <MaterialIcons name='list' size={size} color={color} />
                )
            }}/>
            <Tabs.Screen name='order' options={{
                tabBarLabel: "Pedidos",
                tabBarIcon: ({color, size}) => (
                    <MaterialIcons name='shopping-bag' size={size} color={color} />
                )
            }}/>
             <Tabs.Screen name='product' options={{
                tabBarButton: () => null,
            }}/>
        </Tabs>
    )

}