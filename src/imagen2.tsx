import React from "react";
import { View, Image, StyleSheet } from "react-native";

export default function Imagen2() {

    // esta pantalla muestra otra imagen diferente
    return (
        <View style={styles.container}>

            <Image
                source={{ uri: "https://picsum.photos/401" }}
                style={styles.imagen}
            />

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    imagen: {
        width: 260,
        height: 260,
        borderRadius: 10,
    },
});