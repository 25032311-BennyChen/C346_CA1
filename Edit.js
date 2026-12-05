import React, {useState} from 'react';
import {Text, View, TextInput, StyleSheet, Button, Alert} from 'react-native';
import { datasource, saveFoods } from './Data';
import { Picker } from '@react-native-picker/picker';

const styles = StyleSheet.create({
    container: {
        flex: 1,
        marginTop: 40,
        paddingHorizontal: 16,
        backgroundColor: '#FFFFFF',
    },
    title: {
        textAlign: 'center',
        fontSize: 28,
        fontWeight: 'bold',
        color: 'blue',
        marginBottom: 24,
    },
    label: {
        fontSize: 15,
        fontWeight: '600',
        marginBottom: 6,
    },
    input: {
        minHeight: 48,
        paddingHorizontal: 12,
        marginBottom: 16,
        borderWidth:5,
        borderColor: 'black',
        borderRadius: 12,
        backgroundColor: 'white',
    },
})

const Edit = ({navigation, route}) => {
    const [name,setName] = useState(route.params.name);
    const [calorie, setCalorie] = useState(route.params.calorie);
    const [meal, setMeal] = useState(route.params.meal );
    return (
        <View  style={styles.container}>
            <Text style={styles.title}>Edit Food</Text>
            <Text style={styles.label}> Food Name: </Text>
            <TextInput
                value={name}
                style={styles.input}
                onChangeText={(text) => setName(text)}
            />
            <Text></Text>
            <Text  style={styles.label}> Calorie Intake: </Text>
            <TextInput
                value={String(calorie)}
                style={styles.input}
                onChangeText={(text) => setCalorie(text)}
            />
            <Text style={styles.label}>Meal</Text>
            <Picker selectedValue={meal} onValueChange={setMeal}>
                <Picker.Item label="Breakfast" value="Breakfast" />
                <Picker.Item label="Lunch" value="Lunch" />
                <Picker.Item label="Dinner" value="Dinner" />
                <Picker.Item label="Snack" value="Snack" />
            </Picker>

            <Button title='Save'
                    onPress={ async ()=>{
                        // convert to string first as number type data being passed
                        const calorieText = String(calorie).trim();
                        const calorieValue = Number(calorieText);

                        const foodName = name.trim();

                        if (foodName === '' || /[0-9]/.test(foodName)) {
                            Alert.alert('Invalid food name', 'Enter a food name without digits.');
                            return;
                        }

                        if (calorieText === '' || !Number.isFinite(calorieValue) || calorieValue < 0) {
                            Alert.alert('Invalid calories', 'Please enter a number of 0 or more.');
                            return;
                        }

                        let item = {key:foodName,calorie:calorie, meal: meal};
                        // create new array including the existing food items
                        const updatedFoods = [...datasource];
                        // replace the food object at the selected index with updated food object
                        updatedFoods[route.params.index] = item;

                        // saved the entire updated array to AsyncStorage
                        if (await saveFoods(updatedFoods)) {
                            navigation.navigate('Home');
                        }
                    }
                    }
            />
            <View style={{ marginTop: 12 }}>
                <Button color="red" title='Delete' onPress={() => {
                    Alert.alert('Confirm Delete', 'Are you sure?', [
                        {
                            text: 'Yes', onPress: async () => {

                                const updatedFoods = [...datasource];
                                // find the position, and remove the items
                                updatedFoods.splice(route.params.index, 1);

                                // save the changes to AsyncStorage
                                if (await saveFoods(updatedFoods)) {
                                    navigation.navigate('Home');
                                }
                            }
                        },
                        {text: 'No'}
                    ]);
                }} />
            </View>

        </View>
    )
}

export default Edit;