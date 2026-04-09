import { StyleSheet } from 'react-native';

export default StyleSheet.create({
    bodyText:{
        fontSize: 14,
        fontFamily: 'sans-serif',
        textAlign: 'left'
    },
    errorMessage:{
       color: '#FF0000',
       fontSize: 12,
        fontFamily: 'sans-serif'
    },
    headerDefault:{
        fontSize: 32,
        fontFamily: 'sans-serif',
        textAlign: 'center',
        fontWeight: 'bold'
    },
    subtitle:{
        fontSize: 18,
        fontFamily: 'sans-serif',
        textAlign: 'center',
        fontStyle: 'italic'
    },
    button: {
        borderRadius: 10,
        borderColor: '#252525',
        borderWidth: 3,
        paddingVertical: 10,
        paddingHorizontal: 15,
        backgroundColor: '#8DC63F',
        shadowColor: 'black',
        shadowOffset: {width: 2, height: 2},
        shadowRadius: 15,
        shadowOpacity: 1,
        elevation: 1,
        width: 150
    },
    disabledButton: {
        borderRadius: 10,
        borderColor: '#BEBEBE',
        borderWidth: 3,
        paddingVertical: 10,
        paddingHorizontal: 15,
        backgroundColor: '#858585',
        shadowColor: 'black',
        shadowOffset: {width: 2, height: 2},
        shadowRadius: 15,
        shadowOpacity: 1,
        elevation: 1,
        width: 150
    },
    buttonText: {
        color: '#252525',
        fontWeight: 'bold',
        fontSize: 16,
        textAlign: 'center',
    },
    input: {
        borderWidth: 1, 
        padding: 12, 
        fontSize: 16, 
        borderRadius: 8,
        borderColor: '#ddd',
        marginBottom: 16, 
        backgroundColor: '#fff',
        width: 350
    },
    fieldNames:{
        textAlign:'left', 
        width:'100%', 
        paddingLeft:'30', 
        fontWeight: 'bold'
    }

});