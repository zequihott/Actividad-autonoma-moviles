import { StyleSheet } from "react-native";

export const stylesGlobal = StyleSheet.create({
    container:{
        flex: 1,
        backgroundColor: '#87ceeb',
        justifyContent: 'center',
        alignItems: 'center'
    },
    title: { 
        color: 'white',
        fontSize: 40,
        fontWeight: 'bold',
        marginBottom: 35
    },
    image: {
        width: 400,
        height: 300,
        marginBottom: 35
    },
    button: { 
        backgroundColor: '#e9a8ee', 
        padding: 20, 
        borderRadius: 15
    },
    buttonText: { 
        fontWeight: 'bold',
        color: 'white', 
        fontSize: 25
    },
    //Formulario stilos
    container2: { 
        flex: 1, 
        backgroundColor: '#87ceeb',
        padding: 30, 
        justifyContent: 'center' 
    },
    header: { 
        color: 'white',
        fontWeight: 'bold',
        fontSize: 35, 
        textAlign: 'center',
        marginBottom: 35
    },
    input: { 
        borderWidth: 2, 
        borderColor: '#242222',
        padding: 15, 
        borderRadius: 15, 
        marginVertical: 15
        },
    btnDividir: { 
        backgroundColor: '#d49d9d', 
        padding: 15, 
        borderRadius: 15, 
        marginTop: 15 
    },
    buttonText2: {
        color: 'white', 
        textAlign: 'center', 
        fontWeight: 'bold' 
    },
    resultText: { 
        //borderWidth: 2, 
        borderColor: '#242222',
        borderRadius: 15, 
        padding: 10,
        marginTop: 15, 
        fontSize: 20, 
        textAlign: 'center',
        color: 'white' }
})