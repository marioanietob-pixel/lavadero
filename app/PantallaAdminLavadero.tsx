import React, { useState } from 'react';
import { Button, FlatList, StyleSheet, Text, View } from 'react-native';

// Estados
const Estados= ['En espera', 'Lavando', 'Aspirando', 'Secando', 'Finalizado'];

// se define la identificacion del vehiculo
interface Vehiculo {
    placa: string;
    cliente: string;
    estadoIndex: number;
}

//Lista de vehiculos
const ListaVehiculos = [
    {placa: 'abc 123', cliente: 'Pepito Perez', estadoIndex: 0},
    {placa: 'bdf 345', cliente: 'Armando Casas', estadoIndex: 1},
];

export default function PantallaAdminLavadero() {
    const [vehiculos, setVehiculos] = useState(ListaVehiculos);
    
    const avanzarEstado = (placa:string) => {
        const nuevosVehiculos = vehiculos.map((v) => {
            if (v.placa === placa){
                const nuevoIndex = (v.estadoIndex + 1) % Estados.length;
                return {...v, estadoIndex: nuevoIndex};
            }
            return v;

        });
        setVehiculos(nuevosVehiculos);
    };
    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>Panel del Administrador</Text>
            <FlatList
                data={vehiculos}
                keyExtractor={(item) => item.placa}
                renderItem={({item})=>(
                    <View style = {styles.card}>
                        <Text style={styles.nombre}>cliente: {item.cliente}</Text>
                        <Text>Estado: {Estados[item.estadoIndex]}</Text>
                        <Button title='Cambio de estado' onPress={()=>avanzarEstado(item.placa)}/>
                    </View>        
                )}
            />
        </View>
    );
};

// Estilos 

const styles = StyleSheet.create({
    container:{
        flex:1,
        backgroundColor: '#679232ff',
        padding: 20,
    },
    titulo: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
        color: 'white',
    },
    card: {
        backgroundColor: '#333',
        padding: 15,
        marginBottom: 10,
        borderRadius: 10,
    },
    nombre: {
        fontSize: 18,
        color: 'lightblue',
        marginBottom: 5,
    },
})






