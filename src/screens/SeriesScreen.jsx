import { Text, View, Image, StyleSheet, ScrollView  } from 'react-native';
import { starTrekSeries } from '../../series';

export default function SeriesScreen({ route }) {

    const serie = starTrekSeries.find(
        s => s.name === route.params.seriesName
    );

    return (
        <ScrollView  style={styles.container}>
            <Text style={styles.title}>
                Star Trek: {route.params.seriesName}
            </Text>

            {serie?.image && (
                <Image source={{ uri: serie.image }} style={styles.img} />
            )}

            <View style={styles.infoContainer}>
                <Text style={styles.label}>Nave:</Text>
                <Text style={styles.value}>{serie?.vessel}</Text>

                <Text style={styles.label}>Capitão:</Text>
                <Text style={styles.value}>{serie?.captain}</Text>

                <Text style={styles.label}>Temporadas:</Text>
                <Text style={styles.value}>{serie?.seasons}</Text>
            </View>

            <Text style={styles.description}>
                {serie?.description}
            </Text>
        </ScrollView >
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#f5f5f5',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 15,
        textAlign: 'center',
    },
    img: {
        width: '100%',
        height: 200,
        borderRadius: 12,
        marginBottom: 20,
    },
    infoContainer: {
        backgroundColor: '#fff',
        padding: 15,
        borderRadius: 10,
        marginBottom: 15,
        elevation: 3,
    },
    label: {
        fontWeight: 'bold',
        color: '#555',
    },
    value: {
        marginBottom: 10,
        fontSize: 16,
    },
    description: {
        fontSize: 16,
        lineHeight: 22,
        color: '#333',
    },
})