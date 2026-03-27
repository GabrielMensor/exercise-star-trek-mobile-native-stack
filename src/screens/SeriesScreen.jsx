import { Text, View } from 'react-native';
import { useState } from 'react';
import { starTrekSeries } from '../../series';

export default function SeriesScreen({ route }) {
    const [vessel, setVessel] = useState()
    const [captain, setCaptain] = useState()
    const [seasons, setSeasons] = useState()
    const [image, setImage] = useState()
    const [description, setDescription] = useState()

    /*     for(n in starTrekSeries.name) {
            if (n == route.params.seriesName) {
                console.log("Deu certo!!!")
            }
        } */
    for (var i = 1; starTrekSeries.length > i; i++) {
        if (starTrekSeries[i].name == route.params.seriesName) {
            setVessel(starTrekSeries[i].vessel)
            setCaptain(starTrekSeries[i].captain)
            setSeasons(starTrekSeries[i].seasons)
            setImage(starTrekSeries[i].image)
            setDescription(starTrekSeries[i].description)
        }
    }


    return (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
            <Text>Profile Screen</Text>
            <Text>{route.params.seriesName}</Text>
            <Text></Text>
        </View>
    );
}