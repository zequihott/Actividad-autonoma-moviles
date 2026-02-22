import React from 'react'
import { Image, Text, TouchableOpacity, View } from 'react-native'
import { RootStackParams } from '../navigator/StackNavigator'
import { StackScreenProps } from '@react-navigation/stack'
import { stylesGlobal } from '../theme/appTheme'

interface Props extends StackScreenProps<RootStackParams, 'Bienvenido'>{};

export const BienvenidoScreen = ({navigation} : Props) => {
    return (
        <View style={stylesGlobal.container}>
            <Text style={stylesGlobal.title}>Bienvenido!!</Text>
            <Image source={{ uri:'https://alcodea.com/wp-content/uploads/2024/06/aplicaciones-moviles-apps-servisoftcorp.com_.jpg' }}
            style={stylesGlobal.image}/>
            <TouchableOpacity style={stylesGlobal.button}
            onPress={() => navigation.navigate('Formulario')}>
                <Text style={stylesGlobal.buttonText}>Ir a Formulario</Text>
            </TouchableOpacity>
        </View>
    )
}
