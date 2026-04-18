import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Animated,
} from "react-native";

export default function App() {
  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const fadeAnim = useState(new Animated.Value(1))[0];

  const nextStep = () => {
    Animated.timing(fadeAnim, {
      toValue: 0,
      duration: 400,
      useNativeDriver: true,
    }).start(() => {
      setStep(2);
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }).start();
    });
  };

  const traits = [
    "Adventurous",
    "Calm",
    "Social",
    "Introvert",
    "Night Lover",
    "Nature Lover",
  ];

  const [selected, setSelected] = useState([]);

  const toggleTrait = (trait) => {
    if (selected.includes(trait)) {
      setSelected(selected.filter((t) => t !== trait));
    } else {
      setSelected([...selected, trait]);
    }
  };

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
      {step === 1 && (
        <View>
          <Text style={styles.title}>Hey there 👋</Text>
          <Text style={styles.subtitle}>What’s your name?</Text>

          <TextInput
            style={styles.input}
            placeholder="Enter your name..."
            value={name}
            onChangeText={setName}
          />

          <TouchableOpacity style={styles.button} onPress={nextStep}>
            <Text style={styles.buttonText}>Continue</Text>
          </TouchableOpacity>
        </View>
      )}

      {step === 2 && (
        <View>
          <Text style={styles.title}>Hi {name} 💜</Text>
          <Text style={styles.subtitle}>
            What describes you the best?
          </Text>

          <View style={styles.tagsContainer}>
            {traits.map((trait) => (
              <TouchableOpacity
                key={trait}
                style={[
                  styles.tag,
                  selected.includes(trait) && styles.tagSelected,
                ]}
                onPress={() => toggleTrait(trait)}
              >
                <Text style={styles.tagText}>{trait}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      )}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffe4ec",
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#6a0dad",
  },
  subtitle: {
    fontSize: 18,
    marginVertical: 10,
    color: "#444",
  },
  input: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 15,
    marginTop: 10,
  },
  button: {
    backgroundColor: "#ff4da6",
    padding: 15,
    borderRadius: 20,
    marginTop: 20,
  },
  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
  },
  tagsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 20,
  },
  tag: {
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 20,
    margin: 5,
  },
  tagSelected: {
    backgroundColor: "#ff4da6",
  },
  tagText: {
    color: "#333",
  },
});