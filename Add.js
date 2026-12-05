import React, {useState} from 'react';
import {Text, View, StyleSheet,TextInput, Button, Alert} from 'react-native';
// import 'saveFoods' to use the function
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




const Add = ({navigation}) => {
    const [name,setName] = useState("");
    const [calorie, setCalorie] = useState("");
    const [meal, setMeal] = useState('Breakfast');
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Add Food</Text>
            <Text style={styles.label}> Food Name: </Text>
            <TextInput
                style={[styles.input,{borderWidth: 1}]}
                onChangeText={(text) => setName(text)}
            />
            <Text></Text>
            <Text style={styles.label}> Calories Intake: </Text>
            <TextInput
                style={[styles.input,{borderWidth: 1}]}
                onChangeText={(text) => setCalorie(text)}
            />
            <Text style={styles.label}>Meal</Text>
            <Picker selectedValue={meal} onValueChange={setMeal}>
                <Picker.Item label="Breakfast" value="Breakfast" />
                <Picker.Item label="Lunch" value="Lunch" />
                <Picker.Item label="Dinner" value="Dinner" />
                <Picker.Item label="Snack" value="Snack" />
            </Picker>
            <Button title='Submit'
                    onPress={async ()=>{
                        const foodName = name.trim();

                        // '//' define a regular expression
                        // '.test' check whether the pattern exists in the food name
                        if (foodName === '' || /[0-9]/.test(foodName)) {
                            Alert.alert('Invalid food name', 'Enter a food name without digits.');
                            return;
                        }

                        // 'Number.isFinite()' checks whether a value is a finite number
                        // '!' to reverse a Boolean value
                        if (calorie.trim() === ''|| !Number.isFinite(Number(calorie.trim())) || Number(calorie.trim() < 0)) {
                            Alert.alert('Invalid calories', 'Please enter a number of 0 or more.');
                            return;
                        }
                        // create new objet to include food name, calorie and meal category
                        let item = {key:foodName,calorie:calorie,meal: meal};
                        // use 'await' to wait for saveFoods() function to complete
                        if (await saveFoods([...datasource, item])) {
                            navigation.navigate('Home');
                        }
                    }
                    }
            />
        </View>
    )
}

export default Add;