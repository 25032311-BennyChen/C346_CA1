import React, { useEffect, useState } from 'react';
import { Text } from 'react-native';
import Navigation from './Navigation.js';
import { loadFoods } from './Data';

export default function App() {
    // to display a loading messsage when retrieving previous saved food items
    const [message, setMessage] = useState('Loading foods...');

    //'useEffect'to retrieve data from storage
    // '[]' means effect run when component is mounting (appear on screen)
    useEffect(() => {
        loadFoods()
            //if loading successful , set message to empty
            .then(() => setMessage(''))
            // display error message when storage read fails or retrieved data is invalid
            .catch(() => setMessage('Could not load saved foods. Reopen the app to retry.'));
    }, []);

    // if message present, display error message
    if (message) {
        return <Text style={{ margin: 48, textAlign: 'center' }}>{message}</Text>;
    }
    // if not, render navigation
    return <Navigation />;
}







