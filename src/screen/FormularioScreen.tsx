import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { stylesGlobal } from '../theme/appTheme';

export const FormularioScreen = () => {

    const [numero1, setNumero1] = useState('');
    const [numero2, setNumero2] = useState('');
    const [resultado, setResultado] = useState('');


    const dividir = () => {
    const num1 = parseFloat(numero1);
    const num2 = parseFloat(numero2);


    if (num1 === 0 && num2 === 0) {
        setResultado('INDETERMINACIÓN');
    } else if (num2 === 0) {
        setResultado('NO EXISTE DIVISIÓN PARA CERO');
    } else {
        setResultado(`Resultado: ${num1 / num2}`);
    }
    };

    return (
    <View style={stylesGlobal.container2}>
        <Text style={stylesGlobal.header}>Formulario:</Text>
        <TextInput 
        placeholder="Campo número 1" 
        keyboardType="numeric"
        style={stylesGlobal.input}
        onChangeText={setNumero1}
        />
        <TextInput 
        placeholder="Campo número 2" 
        keyboardType="numeric"
        style={stylesGlobal.input}
        onChangeText={setNumero2}
        />

    <TouchableOpacity style={stylesGlobal.btnDividir} onPress={dividir}>
        <Text style={stylesGlobal.buttonText2}>Dividir</Text>
    </TouchableOpacity>

        <Text style={stylesGlobal.resultText}>{resultado}</Text>
    </View>
    );
};
