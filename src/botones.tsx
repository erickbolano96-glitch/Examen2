import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../App";
import Boton from "../src/componentes"; // revisa que esta ruta exista

// tipo de navegación
type Navegacion = NativeStackNavigationProp<
  RootStackParamList,
  "Los4Botones"
>;

export default function Los4Botones() {

  // hook para poder navegar entre pantallas
  const navigation = useNavigation<Navegacion>();

  return (
    <View style={styles.container}>
      
      {/* título principal */}
      <Text style={styles.titulo}>Bienvenido</Text>

      {/* botones para navegar */}
      <Boton 
        texto="Imagen 1" 
        accion={() => navigation.navigate("Imagen1")} 
      />

      <Boton 
        texto="Imagen 2" 
        accion={() => navigation.navigate("Imagen2")} 
      />

      <Boton 
        texto=">=" 
        accion={() => navigation.navigate("MayorIgual")} 
      />

      <Boton 
        texto="<=" 
        accion={() => navigation.navigate("MenorIgual")} 
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
  },
  titulo: {
    fontSize: 22,
    textAlign: "center",
    marginBottom: 25,
    fontWeight: "bold",
  },
});