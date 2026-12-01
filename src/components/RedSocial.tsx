import {
    Image,
    ImageSourcePropType,
    StyleSheet,
    View
} from "react-native";

type Props = {
  icono: ImageSourcePropType;
};
export default function RedSocial({ icono }: Props) {
  return (
    <View>
      <Image style={styles.icono} source={icono} />
    </View>
  );
}

const styles = StyleSheet.create({
  icono: {
    width: 32,
    height: 32,
  },
});
