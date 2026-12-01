import RedSocial from "@/components/RedSocial";
import { ThemedView } from "@/components/themed-view";
import { StyleSheet } from "react-native";

export default function HomeScreen() {
  return (
    <ThemedView style={styles.container}>
      <RedSocial icono={require("@/assets/images/IcoTwitter.png")} />
      <RedSocial icono={require("@/assets/images/IcoFacebook.png")} />
      <RedSocial icono={require("@/assets/images/IcoInstagram.png")} />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 100,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    gap: 36,
  },
});
