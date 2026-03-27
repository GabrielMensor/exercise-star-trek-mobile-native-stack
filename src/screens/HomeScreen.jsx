import { Text, View, TextInput, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Button } from '@react-navigation/elements';
import { useState } from 'react';

export default function HomeScreen() {
    const navigation = useNavigation();
    const [value, setText] = useState('')

    return (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
            <Text>Star Trek: Era de Ouro</Text>
            <Text>Pesquise por alguma das primeiras séries do Universo Star Trek para decobrir o início da missão de "Audaciosamente indo onde nenhum home jamais esteve" </Text>
            <TextInput
                style={styles.input}
                placeholder='Digite o nome da série'
                onChangeText={text => setText(text)}
                value={value}
            />
            <Button onPress={() => navigation.navigate('Serie', {seriesName: value})}>
                Go to Profile
            </Button>
        </View>
    )
}

const styles = StyleSheet.create({
    input: {
        width: 250,
        padding: 5,
        borderColor: '#000',
        borderRadius: 10,
        borderWidth: 1,
        margin: 12,
    }
})