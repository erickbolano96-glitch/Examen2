import React, { useState } from "react";
import { View, TextInput, Text } from "react-native";
import Boton from "../src/componentes";

export default function MayorIgual() {

  const [form, setForm] = useState({
    num1: "",
    num2: ""
  });

  const [resultado, setResultado] = useState("");

  const comparar = () => {

    const n1 = Number(form.num1);
    const n2 = Number(form.num2);

    if (n1 > n2) {
      setResultado(n1 + " es mayor que " + n2);
    } else if (n2 > n1) {
      setResultado(n2 + " es mayor que " + n1);
    } else {
      setResultado("Son iguales");
    }
  };

  return (
    <View>

      <TextInput
        placeholder="Numero 1"
        onChangeText={(text) => setForm({ ...form, num1: text })}
      />

      <TextInput
        placeholder="Numero 2"
        onChangeText={(text) => setForm({ ...form, num2: text })}
      />

      <Boton texto="Comparar >=" accion={comparar} />

      <Text>{resultado}</Text>

    </View>
  );
}