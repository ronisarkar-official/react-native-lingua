import '@/global.css';
import React from 'react';
import { Text, View } from 'react-native';
import { Link } from 'expo-router';

export default function HomeScreen() {
	return (
		<View className="h-screen flex justify-center items-center">
			<Text className="text-h1 color-lingua-purple">Lingua</Text>
		</View>
	);
}
