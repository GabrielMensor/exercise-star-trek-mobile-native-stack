import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen'
import SeriesScreen from '../screens/SeriesScreen';

export default function Routes() {
      return (
        <NavigationContainer>
          <Stack.Navigator>
            <Stack.Screen name="Home" component={HomeScreen} />
            <Stack.Screen name="Serie" component={SeriesScreen} />
          </Stack.Navigator>
        </NavigationContainer>
      );
}

const Stack = createNativeStackNavigator();