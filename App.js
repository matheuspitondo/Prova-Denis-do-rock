import React, { useState } from 'react';
import { 
  View, 
  Button, 
  Alert, 
  Image, 
  StyleSheet,
  ScrollView 
} from 'react-native';

const App = () => {
  const [showImage, setShowImage] = useState(false);

  const handlePress = () => {

    Alert.alert(
      "Alerta", 
      "Você clicou no botao",
      [
        { text: "Fechar", style: "cancel" }
      ]
    );

    setShowImage(true);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Button 
        title="Clicar para ver alert" 
        onPress={handlePress}
        color="#007AFF"
      />

      {showImage && (
        <Image 
          source={{ 
            uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLJrOEdb-tcjgWdikYRIWU2wi-_-rv5rsL1A&s' 
          }}
          style={styles.image}
          resizeMode="contain"
        />
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  image: {
    marginTop: 40,
    width: 320,
    height: 320,
    borderRadius: 20,
    borderWidth: 3,
    borderColor: '#007AFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 8,
  },
});

export default App;