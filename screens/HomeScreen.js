import { Button, StyleSheet, Text, View } from "react-native";

export default function HomeScreen({navigation}) {
    return (
        <View style={styles.viewMain}>
            <Text style={styles.text}>Olá, acompanhe a lista de filmes disponíveis!</Text>
            <Button
                title='Ir para Detalhes'
                onPress={() => navigation.navigate("Detalhes")}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    viewMain: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'column',
        gap: 20,
        padding: 15
    },

    text: {
        fontSize: 20,
        textAlign: 'center'
    }
})