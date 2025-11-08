import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { getEstadoActual, getPuntosUsuario, NombreLavadero } from './varConstLavadero';
import { Button } from 'react-native';

export default function PantallaEstadoLavado() {

    console.log("nombre", NombreLavadero);
    console.log("estado actual",getEstadoActual());
    console.log("ountos", getPuntosUsuario());
    
    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>{NombreLavadero}</Text>

            <Text style={styles.etiqueta}>Estado del vehiculo:</Text>
            <Text style={styles.estado}>{getEstadoActual()}</Text>
            <Text style={styles.etiqueta}>Puntos:</Text>
            <Text style={styles.Puntos}>{getPuntosUsuario()}</Text>

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#222', //oscuro
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
    },
    titulo:{
        fontSize: 28,
        fontWeight: 'bold',
        color: '#bbb',
        marginBottom: 30,
    },
    etiqueta:{
        fontSize: 24,
        fontWeight: '500',
        color: '#666',
    },
    estado:{
        fontSize: 22,
        color: 'yellow',
        marginBottom: 20,
    },
    Puntos:{
        fontSize: 22,
        color: 'lightgreen',
    },
});