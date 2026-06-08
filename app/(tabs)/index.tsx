import { Picker } from "@react-native-picker/picker";
import { useEffect, useRef, useState } from "react";
import { AccessibilityInfo, Alert, FlatList, Pressable, Text, TextInput, View } from "react-native";
import { Item } from "../types/item";
import {styles} from "../styles/styles";
import Contador from "../components/contador";
import ItemLista from "../components/itemLista";
import Filtros from "../components/filtros";
import PickerCategoria from "../components/pickerCategoria";
import Mensagem from "../components/mensagem";
import Botao from "../components/botao";
import {salvarLista, carregarLista} from "../services/listaService";

export default function HomeScreen() {

  const [item, setItem] = useState("");
  const [quantidade, setQuantidade] = useState("");
  const [lista, setLista] = useState<Item[]>([]);
  const [filtro, setFiltro] = useState("todos");
  const [categoria, setCategoria] = useState("Alimentos");
  const listaFiltrada = lista.filter((item) => {
    if (filtro === "pendentes") {
      return !item.comprado;
    }
    if (filtro === "comprados") {
      return item.comprado;
    }
    return true;
  });
  const inputRef = useRef<TextInput>(null);
  const [indiceEdicao, setIndiceEdicao] = useState<number | null>(null);
  const [mensagem, setMensagem] = useState("");

  function adicionarItem() {
    if (item.trim() === "") {
      AccessibilityInfo.announceForAccessibility("Digite um item antes de adicionar");
      inputRef.current?.focus();
      return;
    }

    const itemJaExiste = lista.some(produto => produto.nome.toLowerCase() === item.toLowerCase());

    if (itemJaExiste && indiceEdicao === null) {

      mostrarMensagem(`O item ${item} já está na lista`);
      AccessibilityInfo.announceForAccessibility(`O item ${item} já está na lista`);
      setItem("");
      inputRef.current?.focus();
      return;
    }

    if (indiceEdicao !== null) {
      const novaLista = lista.map((produto, index) => {
        if (index === indiceEdicao) {
          return { ...produto, nome: item, quantidade: quantidade };
        }
        return produto;
      });
      setLista(novaLista);
      setIndiceEdicao(null);
      setItem("");
      AccessibilityInfo.announceForAccessibility(`Item atualizado para ${item}`);
    } else {

      const novoItem = {
        nome: item,
        quantidade: quantidade,
        comprado: false,
        categoria: categoria
      };

      setLista([...lista, novoItem]);
      setItem("");
      setQuantidade("");

      AccessibilityInfo.announceForAccessibility(`Item ${novoItem.nome} adicionado com sucesso. A lista possui ${lista.length + 1} itens`);
    }
    inputRef.current?.focus();
  }

  function removerItem(indexRemover: number) {

    const itemRemovido = lista[indexRemover];
    const novaLista = lista.filter((_, index) => index !== indexRemover);

    setLista(novaLista);

    if (novaLista.length === 0) {
      AccessibilityInfo.announceForAccessibility(`Item ${itemRemovido.nome} removido com sucesso. A lista de compras está vazia`);
    } else if (novaLista.length === 1) {
      AccessibilityInfo.announceForAccessibility(`Item ${itemRemovido.nome} removido com sucesso. A lista agora possui 1 item`);
    } else {
      AccessibilityInfo.announceForAccessibility(`Item ${itemRemovido.nome} removido com sucesso. A lista agora possui ${novaLista.length} itens`);
    }
  }

  function marcarComoComprado(indexItem: number) {
    const novaLista = lista.map((produto, index) => {
      if (index === indexItem) {
        return { ...produto, comprado: !produto.comprado };
      }
      return produto;
    });

    setLista(novaLista);

    const itemAlterado = novaLista[indexItem];

    if (itemAlterado.comprado) {
      AccessibilityInfo.announceForAccessibility(`${itemAlterado.nome} marcado como comprado`);
    } else {
      AccessibilityInfo.announceForAccessibility(`${itemAlterado.nome} desmarcado como comprado`);
    }
  }

  async function salvarLista(listaSalvar: { nome: string; comprado: boolean }[]) {
    try {
      const listaJSON = JSON.stringify(listaSalvar);
      await AsyncStorage.setItem("listaCompras", listaJSON);
    } catch (erro) {
      console.log("Erro ao salvar lista", erro);
    }
  }

  useEffect(() => { salvarLista(lista); }, [lista]);

  async function carregarLista() {
    try {
      const listaSalva = await AsyncStorage.getItem("listaCompras");

      if (listaSalva !== null) {
        const listaConvertida = JSON.parse(listaSalva);
        setLista(listaConvertida);
      }
    } catch (erro) {
      console.log("Erro ao carregar lista", erro);
    }
  }

  useEffect(() => { carregarLista(); }, []);

  const totalItens = lista.length;

  const itensComprados = lista.filter(item => item.comprado).length;

  const itensPendentes = lista.filter(item => !item.comprado).length;

  function limparLista() {

    setLista([]);
    AccessibilityInfo.announceForAccessibility("Todos os itens foram removidos da lista");

  }

  function confirmarLimpezaLista() {

    Alert.alert(
      "Limpar lista",
      "Tem certeza que deseja apagar todos os itens da lista?",
      [
        { text: "Cancelar", style: "cancel" },
        { text: "Apagar", style: "destructive", onPress: limparLista }
      ]
    );
  }

  function iniciarEdicao(index: number) {
    const itemEditar = lista[index];
    setItem(itemEditar.nome);
    setQuantidade(itemEditar.quantidade);
    setIndiceEdicao(index);
    AccessibilityInfo.announceForAccessibility(`Editando item ${itemEditar.nome}`);
    inputRef.current?.focus();
  }

  function mostrarMensagem(texto: string) {
    setMensagem(texto);
    setTimeout(() => { setMensagem(""); }, 3000); // 3 segundos
  }

  function ordenarLista() {
    const listaOrdenada = [...lista].sort((a, b) => a.nome.localeCompare(b.nome));
    setLista(listaOrdenada);
    AccessibilityInfo.announceForAccessibility("Lista ordenada em ordem alfabética");
  }

  const listaFormatada: any[] = [];

  const categoriasUnicas = [...new Set(listaFiltrada.map(item => item.categoria))];

  categoriasUnicas.forEach((categoria) => {
    listaFormatada.push({ tipo: "categoria", titulo: categoria });

    listaFiltrada
    .filter(item => item.categoria === categoria)
    .forEach(item => {
      listaFormatada.push({ tipo: "item", dados: item });
    });
  });

  return (
    <View style={styles.container}>
      <Text style={styles.title}
        accessibilityRole="header">Lista de Compras</Text>

      <Contador 
        totalItens={totalItens}
        itensComprados={itensComprados}
        itensPendentes={itensPendentes}
      />

      <TextInput
        ref={inputRef}
        style={styles.input}
        value={item}
        onChangeText={setItem}
        placeholder="Digite o item"
        accessibilityLabel="Campo para digitar o nome do item"
        accessibilityHint="Digite o nome do produto que deseja adicionar à lista"
      />

      <Mensagem texto={mensagem} />

      <TextInput
        style={styles.input}
        value={quantidade}
        onChangeText={setQuantidade}
        placeholder="Quantidade"
        keyboardType="numeric"
        accessibilityLabel="Campo para digitar a quantidade"
        accessibilityHint="Digite o nome do produto que deseja adicionar à lista"
      />

      <PickerCategoria
        categoria={categoria}
        onSelecionarCategoria={(novaCategoria) => setCategoria(novaCategoria)}
      />

      <Botao titulo={indiceEdicao !== null ? "Salvar edição" : "Adicionar"}
      onPress={adicionarItem}
      accessibilityLabel={indiceEdicao !== null ? "Salvar edição de um item" : "Adicionar item"}
      accessibilityHint="Adiciona o item digitado à lista de compras"

      />

      <Botao titulo="Limpar Lista"
      estilo={styles.limparButton}
      onPress={confirmarLimpezaLista}
      accessibilityLabel="Limpar Lista"
      accessibilityHint="Remover todos os itens da lista de compras"
      />

      <Filtros 
        onMostrarTodos={() =>setFiltro("todos")}
        onMostrarPendentes={() =>setFiltro("pendentes")}
        onMostrarComprados={() =>setFiltro("comprados")}
        onOrdenar={ordenarLista}
      />

      <FlatList
        data={listaFormatada}
        keyExtractor={(item, index) => {
          if (item.tipo === "categoria") {
            return "categoria-" + item.titulo;
          }
          return item.dados.nome + "-" + index;
        }}
        renderItem={({ item }) => {

          // 👉 Caso seja um título de categoria
          if (item.tipo === "categoria") {
            return (
              <Text
                style={styles.tituloCategoria}
                accessibilityRole="header"
              >
                {item.titulo}
              </Text>
            );
          }

          // 👉 Caso seja um item normal
          const produto = item.dados;

          const indexOriginal = lista.findIndex((p) => p.nome === produto.nome && p.categoria === produto.categoria);

          return (
            <ItemLista
              produto={produto} 
              onMarcarComprado={() => marcarComoComprado(indexOriginal)}
              onEditar={() => iniciarEdicao(indexOriginal)}
              onRemover={() => removerItem(indexOriginal)}
          />
          );
        }}
      />
    </View>
  );
}