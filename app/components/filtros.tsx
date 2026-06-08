import { Pressable, Text, View } from "react-native";

import { styles } from "../styles/styles";

type Props = {

  onMostrarTodos: () => void;

  onMostrarPendentes: () => void;

  onMostrarComprados: () => void;

  onOrdenar: () => void;

};

export default function Filtros({onMostrarTodos, onMostrarPendentes, onMostrarComprados, onOrdenar}: Props) {

  return (

    <View style={styles.filtros}>

      <Pressable
        style={styles.filtroButton}
        onPress={onMostrarTodos}
        accessibilityRole="button"
        accessibilityLabel="Mostrar todos os itens"
      >
        <Text>Todos</Text>
      </Pressable>

      <Pressable
        style={styles.filtroButton}
        onPress={onMostrarPendentes}
        accessibilityRole="button"
        accessibilityLabel="Mostrar apenas itens pendentes"
      >
        <Text>Pendentes</Text>
      </Pressable>

      <Pressable
        style={styles.filtroButton}
        onPress={onMostrarComprados}
        accessibilityRole="button"
        accessibilityLabel="Mostrar apenas itens comprados"
      >
        <Text>Comprados</Text>
      </Pressable>

      <Pressable
        style={styles.filtroButton}
        onPress={onOrdenar}
        accessibilityRole="button"
        accessibilityLabel="Ordenar lista em ordem alfabética"
      >
        <Text>Ordenar A-Z</Text>
      </Pressable>

    </View>

  );

}