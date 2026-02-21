import React from "react";
import { View, Image, StyleSheet } from "react-native";

export default function Imagen1() {

  // pantalla que solo muestra una imagen
  return (
    <View style={styles.container}>
      
      <Image
        source={{ uri: "https://picsum.photos/400" }}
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