import { AccessibilityInfo } from "react-native";
import { Picker } from "@react-native-picker/picker";
import { styles } from "../styles/styles";

type Props = {

  categoria: string;
  onSelecionarCategoria: (categoria: string) => void;

};

export default function PickerCategoria({categoria, onSelecionarCategoria}: Props) {

  return (

    <Picker

      selectedValue={categoria}

      onValueChange={(itemValue) => {onSelecionarCategoria(itemValue);

        AccessibilityInfo.announceForAccessibility(`Categoria selecionada: ${itemValue}`);

      }}

      style={styles.picker}
      accessibilityLabel="Seleção de categoria do item"
      accessibilityHint="Deslize para cima ou para baixo para escolher uma categoria"
      accessibilityValue={{text: categoria}}
    >

      <Picker.Item
        label="Hortifruti"
        value="Hortifruti"
      />

      <Picker.Item
        label="Mercearia"
        value="Mercearia"
      />

      <Picker.Item
        label="Açougue"
        value="Açougue"
      />

      <Picker.Item
        label="Frios"
        value="Frios"
      />

      <Picker.Item
        label="Laticínios"
        value="Laticínios"
      />

      <Picker.Item
        label="Padaria"
        value="Padaria"
      />

      <Picker.Item
        label="Bebidas"
        value="Bebidas"
      />

      <Picker.Item
        label="Higiene"
        value="Higiene"
      />

      <Picker.Item
        label="Limpeza"
        value="Limpeza"
      />

      <Picker.Item
        label="Congelados"
        value="Congelados"
      />

      <Picker.Item
        label="Utilidades"
        value="Utilidades"
      />

    </Picker>

  );

}