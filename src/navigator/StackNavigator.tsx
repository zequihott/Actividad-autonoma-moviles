import { createStackNavigator } from '@react-navigation/stack';
import React from 'react'
import { BienvenidoScreen } from '../screen/BienvenidoScreen';
import { FormularioScreen } from '../screen/FormularioScreen';

export type RootStackParams = {
    Bienvenido: undefined;
    Formulario: undefined;
}

const Stack = createStackNavigator<RootStackParams>();

export const StackNavigator = () => {
    return (
        <Stack.Navigator screenOptions={{
    }}>
        <Stack.Screen name="Bienvenido" options={{headerShown: false}} component={BienvenidoScreen} />
        <Stack.Screen name="Formulario" options={{headerShown: false}} component={FormularioScreen} />
    </Stack.Navigator>
    )
}   
