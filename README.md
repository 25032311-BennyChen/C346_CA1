# Calorie Tracker Mobile Application

## Brief Description

Calorie Tracker is a mobile application developed using React Native for my C346 CA1 project. The application allows users to record, manage and monitor their daily calorie intake by keeping track of the food they consume.

Users can categorise their food items into Breakfast, Lunch, Dinner and Snack. The application calculates the overall calorie intake and compares it against the reference daily calorie intake values for males and females.

The application aims to help users better understand their eating habits and become more aware of their daily calorie consumption through a simple and user-friendly interface.

## Feature Highlights

### Core Features

Food List Display – Displays food items, calorie amounts and meal categories using a FlatList.

Add Food – Allows users to add new food items by entering the food name, calorie amount and selecting a meal category.

Edit Food – Allows users to modify existing food records.

Delete Food – Allows users to remove unwanted food records, with a confirmation alert to prevent accidental deletion.

Calorie Summary – Calculates the overall calorie intake and compares it against the daily reference values of 2,200 kcal for males and 1,800 kcal for females.

Screen Navigation – Allows users to navigate between the Home, Add and Edit screens.

User-Friendly Interface – Uses StyleSheet, Flexbox and icons to improve the appearance and usability of the application.

## Additional Features

1. Input Validation

Input validation is implemented on both the Add and Edit screens to prevent invalid data from being saved.

Rejects empty food names and food names containing digits.

Rejects empty, non-numeric, non-finite and negative calorie values.

Removes unnecessary leading and trailing whitespace during validation.

Displays appropriate alert messages when invalid input is detected.

Performs an additional calorie validation check before calculating the calorie summary.

This feature helps maintain data accuracy and prevents invalid calorie values from affecting the calculations.

2. Meal Subtotal Calculation

In addition to calculating the overall calorie intake, the application calculates individual calorie subtotals for the following meal categories:

Breakfast

Lunch

Dinner

Snack

A JavaScript object is used to store and accumulate the calorie subtotal for each meal category. The meal breakdown is displayed alongside the overall calorie intake in the calorie summary alert.

This feature allows users to better understand how their calorie intake is distributed across different meals.

3. Data Persistence Using AsyncStorage

AsyncStorage is implemented to preserve food records locally on the user's device.

Automatically saves food records when an item is added, edited or deleted.

Uses JSON.stringify() to convert the food array into a JSON string for storage.

Uses JSON.parse() to restore the saved food array when the application starts.

Implements asynchronous operations and error handling to manage the saving and loading processes.

Prevents overlapping saving operations.

This feature ensures that successfully saved food records remain available even after the application is closed and restarted.
## ScreenShots
<img alt="Screenshot 2026-12-05 215647.png" height="400" src="../../Users/User/OneDrive%20-%20Republic%20Polytechnic/Pictures/Screenshots/Screenshot%202026-12-05%20215647.png" width="200"/>

<img alt="img.png" height="400" src="img.png" width="200"/>

<img alt="img_1.png" height="400" src="img_1.png" width="200"/>

<img alt="img_2.png" height="400" src="img_2.png" width="200"/>