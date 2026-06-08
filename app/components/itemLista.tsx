import { Pressable, Text, View } from "react-native";

import { styles } from "../styles/styles";

import Botao from "./botao";

import { Item } from "../types/item";

type Props = {
  produto: Item;

  onMarcarComprado: () => void;

  onEditar: () => void;

  onRemover: () => void;
};

export default function ItemLista({ produto, onMarcarComprado, onEditar, onRemover }: Props) {

  return (

    <View style={styles.itemContainer}>

      <Text
        style={[
        styles.itemLista,
        produto.comprado && styles.itemComprado
        ]}

        accessibilityRole="text"

        accessibilityLabel={
        produto.comprado
        ? `${produto.nome}, item comprado, categoria ${produto.categoria}`
        : `${produto.nome}, item não comprado, categoria ${produto.categoria}`
        }
      >

      {produto.nome}

      </Text>

      <Botao titulo={produto.comprado
      ? "Comprado"
      : "Marcar como comprado"}
      onPress={onMarcarComprado}
      accessibilityLabel={`Marcar ${produto.nome} como comprado`}
      accessibilityHint="Marca ou desmarca este item como comprado"
      />

      <Botao titulo="Editar"
      onPress={onEditar}
      accessibilityLabel={`Editar ${produto.nome}`}
      accessibilityHint="Permite alterar o nome deste item"
      estilo={styles.editarButton}
      />

      <Botao titulo="Remover"
      onPress={onRemover}
      accessibilityLabel={`Remover ${produto.nome}`}
      accessibilityHint="Remove este item da lista"
      estilo={styles.removeButton}
      />

    </View>
  );
}