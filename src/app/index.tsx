import Descripcion from "@/components/Descripcion";
import { ThemedView } from "@/components/themed-view";
import { StyleSheet } from "react-native";

export default function HomeScreen() {
  return (
    <ThemedView style={styles.container}>
      <Descripcion
        icono={require("@/assets/images/IcoUbicacion.png")}
        texto="Connaught Place, Delhi, 110001"
      ></Descripcion>
      <Descripcion
        icono={require("@/assets/images/IcoReloj.png")}
        texto="08-00 to 22-00 ,  All days of week"
      ></Descripcion>
      <Descripcion
        icono={require("@/assets/images/IcoTelefono.png")}
        texto="1800-420-8400"
      ></Descripcion>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 100,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "column",
    gap: 0,
  },
});
