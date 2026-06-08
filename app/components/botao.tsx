import { Pressable, Text, ViewStyle } from "react-native";

import { styles } from "../styles/styles";

type Props = {

  titulo: string;
  onPress: () => void;
  accessibilityLabel: string;
  accessibilityHint?: string;
  estilo?: ViewStyle;

};

export default function Botao({titulo, onPress, accessibilityLabel, accessibilityHint, estilo}: Props) {

  return (

    <Pressable

      style={[styles.button, estilo]}

      onPress={onPress}

      accessibilityRole="button"

      accessibilityLabel={accessibilityLabel}

      accessibilityHint={accessibilityHint}
    >

      <Text style={styles.buttonText}>

        {titulo}

      </Text>

    </Pressable>

  );

}