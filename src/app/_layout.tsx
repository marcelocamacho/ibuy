import { MaterialIcons } from '@expo/vector-icons';
import { Drawer } from 'expo-router/drawer';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

export default function Layout() {
    return (
       <GestureHandlerRootView>
            <Drawer screenOptions={{
                drawerActiveTintColor: "black",
                drawerInactiveTintColor: "#999999",
                headerShown: false
            }}>
                <Drawer.Screen name='index'
                    options={{
                        drawerLabel: "Entrar",
                        drawerIcon: ({color, size}) => (<MaterialIcons name='home' size={size} color={color} />)

                    }}  
                />
                 <Drawer.Screen name='sign-up'
                    options={{
                        drawerLabel: "Criar conta",
                        drawerIcon: ({color, size}) => (<MaterialIcons name='add' size={size} color={color} />)

                    }}  
                />
            </Drawer>
       </GestureHandlerRootView>
    )
}