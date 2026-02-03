import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { useAuth } from '../context/use-auth.context';
import { readUserPatients } from '../services/user.service';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import ModalPatientInfos from '../components/modal_patient_info.component';
import { userPatient } from '../interfaces/user.interface';

type RootStackParamList = {
  Login: undefined;
  Home: undefined;
};

type NavigationProps = NativeStackNavigationProp<RootStackParamList, 'Login'>;

export default function HomeScreen() {
  const navigation = useNavigation<NavigationProps>();
  const { user, logout } = useAuth();
  const [patientsData, setPatientsData] = useState<userPatient[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState<userPatient>();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    handleGetPatients();
  }, []);

  async function handleLogOut() {
    logout();
    navigation.reset({
      index: 0,
      routes: [{ name: 'Login' }],
    });
  }

  async function handleGetPatients() {
    if (!user) return;
    setLoading(true);
    try {
      const response = await readUserPatients(user);
      setPatientsData(response.data.user_patients);
    } catch (error) {
      console.log('Erro ao buscar pacientes:', error);
    }
    setLoading(false);
  }

  function handleAction(patientItem: userPatient) {
    Alert.alert('Ação', `Você clicou em ${patientItem.name}`);
  }

  return (
    <View style={styles.container}>
      {/* Menu topo */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>CAREAPP</Text>
        <View style={styles.userBox}>
          <Text style={styles.userText}>{user?.name}</Text>
          <TouchableOpacity style={styles.logoutButton} onPress={handleLogOut}>
            <Text style={styles.logoutText}>Sair</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Corpo condicional */}
      {user?.role?.name === 'stake_holder' ? (
        <>
          <TouchableOpacity
            style={styles.refreshButton}
            onPress={handleGetPatients}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.buttonText}>Recarregar</Text>
            )}
          </TouchableOpacity>

          <FlatList
            data={patientsData}
            keyExtractor={(item) => item.cpf}
            renderItem={({ item }) => (
              <View style={styles.tableRow}>
                <Text style={styles.tableText}>{item.name}</Text>
                <TouchableOpacity
                  style={styles.tableButton}
                  onPress={() => {
                    setSelectedPatient(item);
                    setModalOpen(true);
                  }}
                >
                  <Text style={styles.buttonText}>Perfil</Text>
                </TouchableOpacity>
              </View>
            )}
            ListEmptyComponent={
              <Text style={styles.emptyText}>
                Nenhum paciente encontrado, tente recarregar.
              </Text>
            }
            contentContainerStyle={{ paddingBottom: 24 }}
          />
        </>
      ) : (
        <View style={styles.noAccessBox}>
          <Text style={styles.noAccessText}>
            Aplicativo MOBILE unicamente para uso dos clientes. Usuários de cargo {user?.role?.name.toUpperCase()} deverão usar o sistema interno.
          </Text>
        </View>
      )}

      {/* Modal do paciente */}
      <ModalPatientInfos
        open={modalOpen}
        patientData={selectedPatient}
        onClose={() => setModalOpen(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    backgroundColor: '#1e40af',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
  },
  userBox: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  userText: {
    color: '#fff',
    marginRight: 10,
  },
  logoutButton: {
    backgroundColor: '#dc2626',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 6,
  },
  logoutText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  refreshButton: {
    backgroundColor: '#1e40af',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 6,
    margin: 8,
    alignSelf: 'flex-start', // só o tamanho do texto
  },
  tableRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderColor: '#ccc',
    marginHorizontal: 16,
  },
  tableText: {
    fontSize: 16,
  },
  tableButton: {
    backgroundColor: '#1e40af',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 20,
    color: '#666',
  },
  noAccessBox: {
    padding: 24,
  },
  noAccessText: {
    fontSize: 16,
    textAlign: 'center',
    color: '#666',
  },
});
