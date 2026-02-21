import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";

// props que va a recibir el botón
interface Props {
  texto: string;
  accion: () => void;
}

export default function Boton(props: Props) {

  return (
    <TouchableOpacity 
      style={styles.boton} 
      onPress={props.accion}
    >
      <Text style={styles.texto}>
        {props.texto}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  boton: {
    backgroundColor: "#4682B4", // azul normal
    padding: 10,
    marginTop: 10,
    borderRadius: 8,
    alignItems: "center",
  },
  texto: {
    color: "white",
    fontSize: 16,
  },
});