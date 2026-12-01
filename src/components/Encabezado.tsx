import { Image, StyleSheet, Text, View } from "react-native";

export default function Encabezado() {
  return (
    <View style={styles.container}>
      <Image
        style={styles.icono}
        source={require("@/assets/images/IcoRegresar.png")}
      ></Image>
      <View style={styles.textContainer}>
        <Text style={styles.texto}>Contact Us</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 390,
    flexDirection: "row",
    paddingLeft: 24,
    gap: 23,
  },
  icono: {
    width: 20,
    height: 20,
  },
  textContainer: {
    width: 241,
    alignItems: "center",
    justifyContent: "center",
  },
  texto: {
    width: 241,
    alignItems: "center",
    justifyContent: "center",
    fontWeight: 800,
    fontSize: 20,
    lineHeight: 20,
  },
});
