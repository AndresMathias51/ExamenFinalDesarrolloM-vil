import Descripciones from "@/components/Descripciones";
import Encabezado from "@/components/Encabezado";
import Imagen from "@/components/Imagen";
import RedesSociales from "@/components/RedesSociales";
import { ThemedView } from "@/components/themed-view";
import { StyleSheet } from "react-native";

export default function HomeScreen() {
  return (
    <ThemedView style={styles.container}>
      <Encabezado></Encabezado>
      <Imagen></Imagen>
      <Descripciones></Descripciones>
      <RedesSociales></RedesSociales>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 100,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "column",
    gap: 36,
  },
});
