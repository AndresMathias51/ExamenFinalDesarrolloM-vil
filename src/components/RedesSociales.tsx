import { StyleSheet, View } from "react-native";
import RedSocial from "./RedSocial";

export default function RedesSociales() {
  return (
    <View style={styles.container}>
      <RedSocial icono={require("@/assets/images/IcoTwitter.png")} />
      <RedSocial icono={require("@/assets/images/IcoFacebook.png")} />
      <RedSocial icono={require("@/assets/images/IcoInstagram.png")} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 390,
    gap: 36,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
});
