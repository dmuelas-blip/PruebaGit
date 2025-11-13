import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Button from '../components/ Button';
import Input from '../components/Input';
import useForm from '../ utils/useForm';

export default function WelcomeScreen() {
  const { form, handleChange } = useForm({ nombre: '' });

  const handlePress = () => {
    alert(`Bienvenido ${form.nombre || 'usuario'}`);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Pantalla de Bienvenid@</Text>

      <Input
        placeholder="Escribe tu nombre"
        value={form.nombre}
        onChangeText={(text) => handleChange('nombre', text)}
      />

      <Button title="Ingresar" onPress={handlePress} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    color: 'blue' 
  }
});
