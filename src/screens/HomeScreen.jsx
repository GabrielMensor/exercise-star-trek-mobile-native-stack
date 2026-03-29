import { Text, View, TextInput, StyleSheet, Button, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useState } from 'react';
import { starTrekSeries } from '../../series';

export default function HomeScreen() {
    const navigation = useNavigation();
    const [value, setText] = useState('')
    const [error, setError] = useState('');

    const handleSearch = () => {
        const trimmed = value.trim();

        if (!trimmed) {
            setError('Digite o nome de uma série');
            return;
        }

        const exists = starTrekSeries.find(
            s => s.name.toLowerCase() === trimmed.toLowerCase()
        );

        if (!exists) {
            setError('Série não encontrada');
            return;
        }

        setError('');
        navigation.navigate('Serie', { seriesName: exists.name });
    };

    return (
        <KeyboardAvoidingView
            style={{ flex: 1 }}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <ScrollView contentContainerStyle={styles.container}>

                <Text style={styles.title}>
                    Star Trek: Era de Ouro
                </Text>

                <Text style={styles.subtitle}>
                    Pesquise por alguma das primeiras séries do universo Star Trek
                </Text>

                <View style={styles.card}>
                    <TextInput
                        style={[
                            styles.input,
                            error ? { borderColor: '#e74c3c' } : null
                        ]}
                        placeholder='Digite o nome da série'
                        onChangeText={(text) => {
                            setText(text);
                            setError('');
                        }}
                        value={value}
                    />

                    {error ? <Text style={styles.errorText}>{error}</Text> : null}

                    <View style={styles.buttonContainer}>
                        <Button
                            title="Pesquisar"
                            onPress={handleSearch}
                            disabled={!value.trim()}
                        />
                    </View>
                </View>

            </ScrollView>
        </KeyboardAvoidingView>
    )
}

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
        backgroundColor: '#f5f5f5',
    },
    title: {
        fontSize: 26,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 10,
    },
    subtitle: {
        textAlign: 'center',
        color: '#555',
        marginBottom: 20,
    },
    card: {
        width: '100%',
        backgroundColor: '#fff',
        padding: 20,
        borderRadius: 12,
        elevation: 3,
    },
    input: {
        width: '100%',
        padding: 12,
        borderColor: '#ddd',
        borderRadius: 10,
        borderWidth: 1,
        marginBottom: 15,
        fontSize: 16,
        backgroundColor: '#fafafa',
    },
    buttonContainer: {
        borderRadius: 10,
        overflow: 'hidden',
    },
    errorText: {
        color: '#e74c3c',
        marginBottom: 10,
        textAlign: 'center',
    },
});