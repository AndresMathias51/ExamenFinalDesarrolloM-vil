import {
    Image,
    ImageSourcePropType,
    StyleSheet,
    Text,
    View,
} from "react-native";

type Props = {
  icono: ImageSourcePropType;
  texto: string;
};

const Descripcion = ({ icono, texto }: Props) => {
  return (
    <View style={styles.container}>
      <Image style={styles.icono} source={icono} />
      <Text style={styles.texto}>{texto}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
    flexDirection: "row",
    gap: 14,
  },
  icono: {
    width: 24,
    height: 24,
  },
  texto: {
    fontSize: 20,
    lineHeight: 20,
    fontWeight: 600,
  },
});

export default Descripcion;
