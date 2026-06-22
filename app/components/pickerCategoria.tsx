import { AccessibilityInfo } from "react-native";
import { Picker } from "@react-native-picker/picker";
import { styles } from "../styles/styles";
import { categorias } from "../constants/categorias";

type Props = {

  categoria: string;
  onSelecionarCategoria: (categoria: string) => void;

};

export default function PickerCategoria({ categoria, onSelecionarCategoria }: Props) {

  return (

    <Picker

      selectedValue={categoria}

      onValueChange={(itemValue) => {
        onSelecionarCategoria(itemValue);

        AccessibilityInfo.announceForAccessibility(`Categoria selecionada: ${itemValue}`);

      }}

      style={styles.picker}
      accessibilityLabel="Seleção de categoria do item"
      accessibilityHint="Deslize para cima ou para baixo para escolher uma categoria"
      accessibilityValue={{ text: categoria }}
    >

      {categorias.map((categoria) => (
        <Picker.Item
          key={categoria}
          label={categoria}
          value={categoria}
          
        />
      ))};

    </Picker>

  );

}