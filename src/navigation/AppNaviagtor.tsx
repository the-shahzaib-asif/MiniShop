import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from './type';
import LoginScreen from '../screens/LoginScreen';
import HomeScreen from '../screens/HomeScreen';
import ProductDetailsScreen from '../screens/ProductDetailScreen';


const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {

    return (
        <NavigationContainer>
        <Stack.Navigator initialRouteName="Login">

            <Stack.Screen
                name='Login'
                component={LoginScreen}
                options={{ headerShown: false }}
            />
               <Stack.Screen
                name='Home'
                component={HomeScreen}
                options={{ headerShown: false }}
            />
            <Stack.Screen
            name='ProductDetails'
            component={ProductDetailsScreen}
            options={{ headerShown: false }}
            />

        </Stack.Navigator>


    </NavigationContainer>
    );
    


}``