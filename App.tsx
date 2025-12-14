import { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  Button,
  ActivityIndicator,
} from "react-native";

const API_KEY = process.env.EXPO_PUBLIC_WEATHER_API_KEY;

export default function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState<WeatherResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchWeather = async () => {
    if (!city) {
      setError("Syötä kaupunki");
      return;
    }

    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&lang=fi&appid=${API_KEY}`
      );

      if (!response.ok) {
        throw new Error("Kaupunkia ei löytynyt");
      }

      const data: WeatherResponse = await response.json();
      setWeather(data);
    } catch (err) {
      setError("Kaupunkia ei löydy");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sää Sovellus</Text>

      <TextInput
        style={styles.input}
        placeholder="Syötä kaupunki"
        value={city}
        onChangeText={setCity}
      />

      <Button title="Katso sää" onPress={fetchWeather} />

      {loading && <ActivityIndicator size="large" />}

      {error !== "" && <Text style={styles.error}>{error}</Text>}

      {weather && (
        <View style={styles.result}>
          <Text style={styles.city}>{weather.name}</Text>
          <Text>Lämpötila: {weather.main.temp} °C</Text>
          <Text>Tuntuu kuin: {weather.main.feels_like} °C</Text>
          <Text>Säätila: {weather.weather[0].description}</Text>
          <Text>Tuulennopeus: {weather.wind.speed} m/s</Text>
        </View>
      )}
    </View>
  );
}

interface WeatherResponse {
  name: string;
  weather: {
    description: string;
  }[];
  main: {
    temp: number;
    feels_like: number;
  };
  wind: {
    speed: number;
  };
}

const styles = StyleSheet.create({
  container: {
  flex: 1,
  padding: 20,
  justifyContent: "center",
  backgroundColor: "#fff",
},
  title: {
    fontSize: 26,
    marginBottom: 20,
    textAlign: "center",
  },
  input: {
    borderWidth: 1,
    padding: 10,
    marginBottom: 10,
  },
  result: {
    marginTop: 20,
  },
  city: {
    fontSize: 20,
    fontWeight: "bold",
  },
  error: {
    color: "red",
    marginTop: 10,
  },
});
