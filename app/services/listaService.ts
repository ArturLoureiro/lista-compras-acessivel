import AsyncStorage from "@react-native-async-storage/async-storage";

export async function salvarLista(lista: any[]) {
    try {
        const listaJSON = JSON.stringify(lista);
        await AsyncStorage.setItem("listaCompras", listaJSON);
    } catch (erro) {
        console.log("Erro ao salvar lista", erro);
    }
}

export async function carregarLista() {
    try {
        const listaSalva = await AsyncStorage.getItem("listaCompras");

        if (listaSalva !== null) {
            return JSON.parse(listaSalva);
        }
    } catch (erro) {
        console.log("Erro ao carregar lista", erro);
    }
}