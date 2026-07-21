import { View, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { styles } from "./Login.styles";
import Input from "../../components/Input/Input";
import { useLogin } from "./useLogin";
import Button from "../../components/Button/Button";

export default function LoginScreen() {
  const { email, handleEmailChange, password, handlePasswordChange, emailError, passwordError, handleLogin } =
    useLogin();
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Welcome Back</Text>

        <Text style={styles.subtitle}>Sign in to continue</Text>

        <Input
          label="Email"
          placeholder="Enter your email"
          value={email}
          onChangeText={handleEmailChange}
          error={emailError}
        />

        <Input
          label="Password"
          placeholder="Enter your password"
          value={password}
          onChangeText={handlePasswordChange}
          error={passwordError}
          secureTextEntry
        />

        <Button title="Login" onPress={handleLogin} />
      </View>
    </SafeAreaView>
  );
}
