import { Text, TextInput, View } from "react-native";
import { styles } from "./Input.styles";
import { TextInputProps } from "react-native";

// TextInputProps supports all the props that TextInput supports
interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
}

// interface InputProps {
//   label?: string;
//   placeholder: string;
//   value: string;
//   onChangeText: (text: string) => void;
//   secureTextEntry?: boolean;
//   keyboardType?: "default" | "email-address" | "numeric" | "phone-pad";
//   editable?: boolean;
//   maxLength?: number;
//   rightIcon?: React.ReactNode;
// }

export default function Input({
  label,
  error,
  ...props
}: InputProps) {
  return (
    <View style={styles.container}>
      {label && (
        <Text style={styles.label}>
          {label}
        </Text>
      )}

      <TextInput
        style={styles.input}
        {...props}
      />

      {error && (
        <Text style={styles.error}>
          {error}
        </Text>
      )}
    </View>
  );
}
