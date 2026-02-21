import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import Los4Botones from "./src/botones";
import Imagen1 from "./src/imagen1";
import Imagen2 from "./src/imagen2";
import MayorIgual from "./src/mayorIgual";
import MenorIgual from "./src/menorIgual";

export type RootStackParamList = {
  Los4Botones: undefined;
  Imagen1: undefined;
  Imagen2: undefined;
  MayorIgual: undefined;
  MenorIgual: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Los4Botones">
        <Stack.Screen name="Los4Botones" component={Los4Botones} />
        <Stack.Screen name="Imagen1" component={Imagen1} />
        <Stack.Screen name="Imagen2" component={Imagen2} />
        <Stack.Screen name="MayorIgual" component={MayorIgual} />
        <Stack.Screen name="MenorIgual" component={MenorIgual} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}