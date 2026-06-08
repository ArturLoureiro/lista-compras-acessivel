import { StyleSheet } from "react-native";


export const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
  label: {
    fontSize: 16,
    marginBottom: 5,
  },
  input: {
    borderWidth: 1,
    padding: 10,
    borderRadius: 5,
    marginBottom: 15,
  },
  button: {
    backgroundColor: "#007aff",
    padding: 8,
    borderRadius: 5,
    alignItems: "center",
    marginBottom: 20,
    marginRight: 5,
  },
  buttonText: {
    color: "#ffffff",
    fontWeight: "bold",
  },
  itemLista: {
    fontSize: 16,
    marginBottom: 5,
  },
  itemContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    //width: "100%",
    marginBottom: 10,
  },
  removeButton: {
    backgroundColor: "#FF0000",
    padding: 8,
    borderRadius: 5,
    marginRight: 5,
    marginBottom: 20,
  },
  itemComprado: {
    textDecorationLine: "line-through",
    opacity: 0.6
  },
  filtros: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 15
  },
  filtroButton: {
    backgroundColor: "#dddddd",
    padding: 8,
    borderRadius: 5
  },
  contador: {
    marginBottom: 15,
    padding: 10,
    backgroundColor: "#f0f0f0",
    borderRadius: 5
  },
  limparButton: {
    backgroundColor: "#FF9500",
    padding: 12,
    borderRadius: 5,
    alignItems: "center",
    marginBottom: 20,
  },
  editarButton: {
    backgroundColor: "#34C759",
    padding: 8,
    borderRadius: 5,
    marginRight: 5,
    marginBottom: 20,
  },
  mensagem: {
    marginTop: 10,
    color: "#FF0000",
    fontSize: 16
  },
  picker: {
    width: 200,
    marginBottom: 15
  },
  tituloCategoria: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 15,
    marginBottom: 5,
    paddingHorizontal: 5
  },


});