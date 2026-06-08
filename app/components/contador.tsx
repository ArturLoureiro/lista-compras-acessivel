import { Text, View } from "react-native";

import { styles } from "../styles/styles";

type Props = {
  totalItens: number;
  itensComprados: number;
  itensPendentes: number;
};

export default function Contador({totalItens, itensComprados, itensPendentes}: Props) {

  return (

    <View
        style={styles.contador}
        accessibilityRole="summary"
        accessibilityLabel={`A lista possui ${totalItens} itens no total, ${itensComprados} comprados e ${itensPendentes} pendentes`}
      >
        <Text>Total de itens: {totalItens}</Text>
        <Text>Comprados: {itensComprados}</Text>
        <Text>Pendentes: {itensPendentes}</Text>
    </View>

  );
}