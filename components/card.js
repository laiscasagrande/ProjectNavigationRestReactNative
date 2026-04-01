import { StyleSheet } from 'react-native';
import { Card, Text } from 'react-native-paper';

export default function CardMovie({ title, releaseYear }) {

    return (
        <Card>
            <Card.Content style={styles.cardContent}>
                <Text variant="titleLarge" style={styles.title}>
                    {title}
                </Text>
                <Text variant="titleLarge">-</Text>
                <Text variant="bodyMedium" style={styles.year}>
                    {releaseYear}
                </Text>
            </Card.Content>
            <Card.Cover source={require('../assets/movie.webp')} />
        </Card>
    )
}

const styles = StyleSheet.create({
    cardContent: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        padding: 10
    },

    title: {
        fontSize: 20,
        fontWeight: 'bold'
    },

    year: {
        fontSize: 16,
        fontWeight: 'bold',
    }
})