import {Alert, Button, FlatList, StyleSheet, Text, TouchableOpacity, View} from "react-native";
import {datasource} from "./Data";
import React from 'react';
import {FontAwesome6} from "@expo/vector-icons";
import {StatusBar} from "expo-status-bar";


const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        marginTop:20,
        marginBottom:20,
        // alignItems: 'center',
        // justifyContent: 'center',
    },
    foodRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        marginHorizontal: 16,
        marginBottom: 8,
        padding: 14,
        backgroundColor: '#FAFCFA',
        borderWidth: 1,
        borderColor: '#DCE8DF',
        borderRadius: 12,
    },
    foodName: {
        fontSize: 25,
        fontWeight: '900',
        color: 'Black',
    },
    foodDetails: {
        flex: 1,
    },
    mealLabel: {
        fontSize: 14,
        color: '#50645A',
        marginTop: 4,
    },
    calorieText: {
        fontSize: 20,
        fontWeight: '700',
        color: 'red',
    },

    buttonContainer:{
        margin:10,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 8,
        marginBottom: 16,
    },
    headerTitle: {
        fontSize: 28,
        fontWeight: 'bold',
        color: 'blue',
    },
});

const Home = ({navigation}) => {
    const calculateCalories = () => {
        let total = 0;

        const mealTotals = {
            Breakfast: 0,
            Lunch: 0,
            Dinner: 0,
            Snack: 0,
        };

        for (const item of datasource) {
            const calorieText = String(item.calorie).trim();
            const calories = Number(calorieText);

            if (calorieText === '' || !Number.isFinite(calories) || calories < 0) {
                Alert.alert('Invalid calories', `Check the calories for ${item.key}.`);
                return;
            }

            // retrive the meal part
            const meal = item.meal

            total += calories;
            // determine which property to access and add calories accordingly
            mealTotals[meal] += calories;
        }

        // 'object.key' retrieve all property from 'mealTotals' object and return as an array
        // loop through each element
        // use backticks to insert JS values directly into string using ${}, which is known as template literal
        // combine all elements of an array into a single string, '\n' to appear on a separate line
        const mealBreakdown = Object.keys(mealTotals)
            .map((meal) => `${meal}: ${mealTotals[meal]} kcal`)
            .join('\n');

        const menintake = 2200;
        const womenintake = 1800;
        let menmessage = 'At or below';
        let womenmessage = 'At or below';

        if (total > menintake) {
            menmessage = 'Above';
        }

        if (total > womenintake) {
            womenmessage = 'Above';
        }

        // '\n]n' creates an additional blank line
        Alert.alert(
            'Calorie Summary',
            `Total calories: ${total} kcal\n\n` +
            `${mealBreakdown}\n\n` +
            `Men (${menintake} kcal/day): ${menmessage}\n` +
            `Women (${womenintake} kcal/day): ${womenmessage}`
        );};
    const renderItem = ({item, index}) => {
        return (
            <TouchableOpacity
                onPress={() =>
                    navigation.navigate('Edit', {index: index, name: item.key, calorie: item.calorie ,meal: item.meal,})}
                style={styles.foodRow}>
                <View style={styles.foodDetails}>
                    <Text style={styles.foodName}>{item.key}</Text>
                    <Text style={styles.mealLabel}>{item.meal ?? 'Unassigned'}</Text>
                </View>
                <Text style={styles.calorieText}>{item.calorie} kcal</Text>
            </TouchableOpacity>
        );
    };
    return (
        <View style={styles.container}>
            <View style={styles.container}>
                <View style={styles.header}>
                    <FontAwesome6 name='bowl-food' size={25} color="black"/>
                    <Text style={styles.headerTitle}> Calories Tracker </Text>
                </View>
                <FlatList data={datasource} renderItem={renderItem}/>
                <StatusBar style="auto"/>
            </View>

            <View style={styles.buttonContainer}>
                <Button
                    onPress={() => navigation.navigate('Add')}
                    title="Add Food"/>
            </View>
            <View style={styles.buttonContainer}>
                <Button
                    onPress={calculateCalories}
                    title="Calculate Calories"/>
            </View>
            <StatusBar style="auto"/>
        </View>
    );
};

export default Home;