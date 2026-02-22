import React from 'react'
import { StyleSheet, TextInput } from 'react-native';

interface Props {
    placeholder: string;
    onChangeText: (text: string) => void;
}

export const InputComponent = ({ placeholder, onChangeText }: Props) => {
    return (
    <TextInput
        style={styles.input}
        placeholder={placeholder}
        keyboardType="numeric"
        onChangeText={onChangeText}
    />
    );
};

const styles = StyleSheet.create({
    input: {
        backgroundColor: '#eb8484',
        padding: 20,
        borderRadius: 15,
        marginVertical: 15,
        width: 80,
    },
});