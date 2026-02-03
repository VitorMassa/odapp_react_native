import React, { useState, useEffect } from "react";
import {
  Modal,
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import type { userPatient } from "../interfaces/user.interface";

interface ModalProps {
  open: boolean;
  patientData: userPatient | undefined;
  onClose?: () => void;
}

export const emptyUserPatient: userPatient = {
  name: "",
  cpf: "",
  age: "",
  city: "",
  state: "",
  content: "",
};

export default function ModalPatientInfos({
  open,
  patientData,
  onClose,
}: ModalProps) {
  const [dataPatient, setDataPatient] = useState<userPatient>(
    patientData ?? emptyUserPatient
  );

  useEffect(() => {
    if (patientData) setDataPatient(patientData);
  }, [patientData]);

  return (
    <Modal
      visible={open}
      animationType="fade"
      transparent
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.modalContainer}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Informações do Paciente</Text>
            {onClose && (
              <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                <Text style={styles.closeText}>X</Text>
              </TouchableOpacity>
            )}
          </View>

          {/* Conteúdo */}
          <ScrollView style={styles.content}>
            {dataPatient?.cpf ? (
              <>
                <View style={styles.row}>
                  <View style={styles.column}>
                    <Text style={styles.label}>Nome do Paciente:</Text>
                    <TextInput
                      style={styles.input}
                      value={dataPatient.name}
                      editable={false}
                    />

                    <Text style={styles.label}>Cidade:</Text>
                    <TextInput
                      style={styles.input}
                      value={dataPatient.city}
                      editable={false}
                    />
                  </View>

                  <View style={styles.column}>
                    <Text style={styles.label}>CPF:</Text>
                    <TextInput
                      style={styles.input}
                      value={dataPatient.cpf}
                      editable={false}
                    />

                    <View style={styles.row}>
                      <View style={{ flex: 1, marginRight: 8 }}>
                        <Text style={styles.label}>Estado:</Text>
                        <TextInput
                          style={styles.input}
                          value={dataPatient.state}
                          editable={false}
                        />
                      </View>
                      <View style={{ flex: 1 }}>
                        <Text style={styles.label}>Idade:</Text>
                        <TextInput
                          style={styles.input}
                          value={String(dataPatient.age)}
                          editable={false}
                        />
                      </View>
                    </View>
                  </View>
                </View>

                <View style={{ marginTop: 16 }}>
                  <Text style={styles.label}>Laudo do Paciente:</Text>
                  <TextInput
                    style={styles.textarea}
                    value={dataPatient.content}
                    editable={false}
                    multiline
                  />
                </View>
              </>
            ) : (
              <View style={styles.errorBox}>
                <Text style={styles.errorText}>
                  Erro, favor fechar e reabrir o modal
                </Text>
              </View>
            )}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.2)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContainer: {
    width: "90%",
    backgroundColor: "#fff",
    borderRadius: 12,
    overflow: "hidden",
    maxHeight: "80%",
  },
  header: {
    backgroundColor: "#1e40af",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    padding: 12,
    position: "relative",
  },
  headerTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  closeButton: {
    position: "absolute",
    right: 12,
    top: 12,
    backgroundColor: "#dc2626",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  closeText: {
    color: "#fff",
    fontWeight: "bold",
  },
  content: {
    padding: 16,
  },
  row: {
    flexDirection: "row",
    marginBottom: 12,
  },
  column: {
    flex: 1,
    marginRight: 8,
  },
  label: {
    fontWeight: "bold",
    marginBottom: 4,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 8,
    marginBottom: 12,
    backgroundColor: "#f3f4f6",
  },
  textarea: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 8,
    minHeight: 100,
    backgroundColor: "#f3f4f6",
  },
  errorBox: {
    padding: 16,
    backgroundColor: "#dc2626",
    borderRadius: 8,
  },
  errorText: {
    color: "#fff",
    textAlign: "center",
  },
});
