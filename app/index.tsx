import '@/global.css';
import { Link } from 'expo-router';
import React from 'react';
import { Text, View } from 'react-native';

export default function HomeScreen() {
	return (
		<View className="screen-container justify-center items-center gap-6">
			<Text className="text-h1 color-lingua-purple">muolingo</Text>
			<Link
				href="/onboarding"
				className="btn-primary">
				<Text className="btn-primary-text">Open Onboarding</Text>
			</Link>
		</View>
	);
}
