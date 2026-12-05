// allow to access the AsyncStorage methods and display error alerts
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Alert } from 'react-native';

let datasource = [
    {key: 'Cheeseburger', calorie:303, meal: 'Lunch' },
    {key: 'Fries', calorie:312,  meal: 'Snack'},
    {key: 'Chicken Rice', calorie:40, meal: 'Lunch'},
    {key: 'Nasi Lemak',calorie:200, meal: 'Breakfast'},
    {key: 'Laksa',calorie: 400, meal: 'Dinner'},
];

// 'await' wait for operations to finish before continuing with next line
// unique key that application used to identify saved food list
const storageKey = 'c346-calorie-tracker-foods';
let saving = false;

// async declares an asynchronous function to allow to use 'await' inside it
// 'nextfood' is the updated food array that will be saved
export async function saveFoods(nextFoods) {
    // prevent overlapping saving operations
    if (saving) return false;
    saving = true;

    try {
        // 'AsyncStorage.setItem' to save data
        // 'storageKey' to identify where the data is stored
        await AsyncStorage.setItem(storageKey, JSON.stringify(nextFoods));
        // update the foodlist used by the application to keep both updated
        datasource = nextFoods;
        return true;
    } catch {
        Alert.alert('Could not save foods', 'Please try again.');
        return false;
        // always executed
        // to prevent application to execute save operations permanently
        // to block any future attempts to save
    } finally {
        saving = false;
    }
}


export async function loadFoods() {
    //'AsyncStorage.getItem' to retrieve data from the storage
    const json = await AsyncStorage.getItem(storageKey);
    // check whether saved data exists
    // when user just installed for first time, will not have any saved data
    if (json === null) return;

    const savedFoods = JSON.parse(json);
    // check if 'savedFoods' is any array
    if (!Array.isArray(savedFoods)) throw new Error('Invalid saved food list.');
    // replace original datasource with saved-item array
    datasource = savedFoods;
}
export {datasource};