import { images } from '@/constants/images';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function OnboardingScreen() {
	const router = useRouter();

	return (
		<SafeAreaView style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
			<View className="flex-1 justify-between px-6">
				{/* Top Content */}
				<View>
					{/* Logo + App Name */}
					<View className="flex-row items-center justify-center gap-2 pt-4">
						<Image
							source={images.mascotLogo}
							className="w-10 h-10"
							resizeMode="contain"
						/>
						<Text className="text-h2 color-text-primary">muolingo</Text>
					</View>

					{/* Headline */}
					<View className="mt-8">
						<Text className="font-poppins-bold text-4xl leading-[44px] color-text-primary">
							Your AI language
						</Text>
						<Text className="font-poppins-bold text-4xl leading-[4px] color-lingua-purple">
							teacher.
						</Text>
					</View>

					{/* Subtitle */}
					<Text className="text-body-lg color-text-secondary mt-2">
						Real conversations, personalized{'\n'}lessons, anytime, anywhere.
					</Text>
				</View>

				{/* Mascot Illustration with Speech Bubbles */}
				<View className="flex-1 items-center justify-center">
					{/* Speech Bubble - Hello (top left) */}
					<View
						className="absolute z-10 bg-white rounded-2xl px-4 py-2 top-[18%] left-[0%]"
						style={styles.bubbleShadow}>
						<Text className="font-poppins-semibold color-text-primary text-lg">
							Hello!
						</Text>
					</View>

					{/* Speech Bubble - ¡Hola! (top right) */}
					<View
						className="absolute z-10 bg-white rounded-2xl px-4 py-2 top-[12%] right-[5%]"
						style={styles.bubbleShadow}>
						<Text className="font-poppins-semibold color-lingua-purple text-lg">
							¡Hola!
						</Text>
					</View>

					{/* Speech Bubble - 你好! (right side) */}
					<View
						className="absolute z-10 rounded-2xl px-4 py-2 top-[60%] right-[0%] bg-[#FDE8E8]"
						style={styles.bubbleShadowLight}>
						<Text className="font-poppins-semibold text-base color-error">
							你好!
						</Text>
					</View>

					{/* Mascot Image */}
					<Image
						source={images.mascotWelcome}
						className="w-96 h-96"
						resizeMode="contain"
					/>
				</View>

				{/* Get Started Button */}
				<Pressable
					onPress={() => {
						router.push('/(auth)/sign-up');
					}}
					style={({ pressed }) => ({
						backgroundColor: pressed ? '#5B3BF6' : '#6C4EF5',
						borderRadius: 16,
						flexDirection: 'row',
						alignItems: 'center',
						justifyContent: 'center',
						paddingVertical: 16,
						marginBottom: 16,
					})}>
					<Text className="btn-primary-text mr-2 text-lg">Get Started</Text>
					<Ionicons
						name="chevron-forward"
						size={22}
						color="#FFFFFF"
					/>
				</Pressable>
			</View>
		</SafeAreaView>
	);
}

const styles = StyleSheet.create({
	bubbleShadow: {
		shadowColor: '#0D132B',
		shadowOffset: { width: 0, height: 2 },
		shadowOpacity: 0.08,
		shadowRadius: 8,
		elevation: 3,
	},
	bubbleShadowLight: {
		shadowColor: '#0D132B',
		shadowOffset: { width: 0, height: 2 },
		shadowOpacity: 0.06,
		shadowRadius: 6,
		elevation: 2,
	},
});
