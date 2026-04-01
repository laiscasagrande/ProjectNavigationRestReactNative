import { useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { ActivityIndicator } from "react-native-paper";
import CardMovie from "../components/card";

export default function DetailsScreen() {

    const [data, setData] = useState([])
    const [isLoading, setLoading] = useState(true)

    const getMovies = async () => {
        try {
            const response = await fetch('https://reactnative.dev/movies.json');
            const json = await response.json();
            setData(json.movies);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        getMovies()
    }, [])

    return (
        <View style={styles.viewMain}>
            <Text style={styles.text}>Filmes disponíveis: </Text>
            {isLoading ? <ActivityIndicator /> : (
                <ScrollView contentContainerStyle={styles.listMovies}>
                    {data.map((movie) => (
                        <CardMovie key={movie.id} title={movie.title} releaseYear={movie.releaseYear} />
                    ))}
                </ScrollView>

            )}
        </View>
    )
}

const styles = StyleSheet.create({
    viewMain: {
        gap: 20,
        padding: 20
    },

    text: {
        fontSize: 20,
        textAlign: 'center'
    },

    listMovies: {
        flexDirection: 'column',
        gap: 20,
    }
})