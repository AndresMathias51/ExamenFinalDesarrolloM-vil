import { StyleSheet, View } from "react-native";
import Descripcion from "./Descripcion";

export default function Descripciones() {
  return (
    <View style={styles.container}>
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
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 390,
    paddingLeft: 17,
    gap: 31,
  },
});
