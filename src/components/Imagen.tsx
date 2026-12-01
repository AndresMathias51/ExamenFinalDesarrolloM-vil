import { Image, StyleSheet, View } from "react-native";

export default function Imagen() {
  return (
    <View style={styles.container}>
      <Image
        style={styles.icono}
        source={require("@/assets/images/HelpImage.png")}
      ></Image>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 390,
    flexDirection: "row",
    gap: 23,
  },
  icono: {
    width: 360,
    height: 360,
  },
});
