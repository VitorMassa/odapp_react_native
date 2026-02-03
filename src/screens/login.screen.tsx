import React, { useState, useContext } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { AuthContext } from "../context/auth.context";

type RootStackParamList = {
  Login: undefined;
  Home: undefined;
};

type NavigationProps = NativeStackNavigationProp<RootStackParamList, "Login">;

export default function LoginScreen() {
  const navigation = useNavigation<NavigationProps>();
  const auth = useContext(AuthContext);

  const [login, setLogin] = useState("");
  const [senha, setSenha] = useState("");
  const [loading, setLoading] = useState(false);
  const [showErro, setShowErro] = useState(false);

  const handleLogin = async () => {
  setLoading(true);

  console.log("LOGIN")

  try {
    const response = await auth?.login(login, senha); // await direto
    console.log("RESPONSE:", response);
    if (response === true) {
      // login ok, navega
      navigation.reset({
        index: 0,
        routes: [{ name: "Home" }],
      });
    } else {
      // login falhou
      setShowErro(true);
    }
  } catch (error) {
    console.log("Erro login:", error); // aqui pega qualquer exception
    setShowErro(true);
  }

  setLoading(false);
};

  return (
    <View style={styles.container}>
      <Text style={styles.title}>CAREAPP</Text>

      <Text style={styles.label}>Usuário:</Text>
      <TextInput
        style={styles.input}
        placeholder="Usuário"
        value={login}
        onChangeText={setLogin}
      />

      <Text style={styles.label}>Senha:</Text>
      <TextInput
        style={styles.input}
        placeholder="Senha"
        secureTextEntry
        value={senha}
        onChangeText={setSenha}
      />

      <TouchableOpacity
        style={
          login && senha ? styles.buttonOn : styles.buttonOff
        }
        disabled={!login || !senha}
        onPress={() => handleLogin()}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>Entrar</Text>
        )}
      </TouchableOpacity>

      {showErro && (
        <View style={styles.errorBox}>
          <Text style={styles.errorText}>Algo Deu Errado</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 24,
    justifyContent: "center",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#1e40af",
    textAlign: "center",
    marginBottom: 24,
  },
  label: {
    fontSize: 14,
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    marginBottom: 12,
  },
  buttonOn: {
    backgroundColor: "#1e40af",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 10,
  },
  buttonOff: {
    backgroundColor: "#94a3b8",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
  errorBox: {
    marginTop: 16,
    backgroundColor: "#dc2626",
    padding: 10,
    borderRadius: 8,
  },
  errorText: {
    color: "#fff",
    textAlign: "center",
  },
});
