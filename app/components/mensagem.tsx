import { Text } from "react-native";
import { styles } from "../styles/styles";

type Props = {

  texto: string;

};

export default function Mensagem({texto}: Props) {

  // Se não existir mensagem,
  // não renderiza nada
  if (texto === "") {
    return null;
  }

  return (

    <Text

      style={styles.mensagem}

      accessibilityRole="alert"

      accessibilityLabel={texto}
    >

      {texto}

    </Text>

  );

}