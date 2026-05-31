import VerificationModal from '@/components/VerificationModal';
import { images } from '@/constants/images';
import { Colors } from '@/theme/colors';
import { AntDesign, Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import {
	ActivityIndicator,
	Animated,
	Image,
	KeyboardAvoidingView,
	Platform,
	Pressable,
	Text,
	TextInput,
	View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const SOCIAL_BUTTONS = [
	{
		icon: () => (
			<AntDesign name="google" size={20} color="#EA4335" />
		),
		label: 'Continue with Google',
	},
	{
		icon: () => (
			<Ionicons name="logo-facebook" size={22} color="#1877F2" />
		),
		label: 'Continue with Facebook',
	},
	{
		icon: () => (
			<Ionicons name="logo-apple" size={22} color={Colors.textPrimary} />
		),
		label: 'Continue with Apple',
	},
];

export default function SignInScreen() {
	const router = useRouter();
	const [email, setEmail] = useState('');
	const [showVerification, setShowVerification] = useState(false);
	const [isLoading, setIsLoading] = useState(false);
	const [emailError, setEmailError] = useState('');

	// --- Simple fade-in ---
	const fadeAnim = useRef(new Animated.Value(0)).current;

	// --- Input border focus color ---
	const emailBorder = useRef(new Animated.Value(0)).current;

	useEffect(() => {
		Animated.timing(fadeAnim, {
			toValue: 1,
			duration: 350,
			useNativeDriver: true,
		}).start();
	}, []);

	const animateFocus = (anim: Animated.Value, focused: boolean) => {
		Animated.timing(anim, {
			toValue: focused ? 1 : 0,
			duration: 180,
			useNativeDriver: false,
		}).start();
	};

	const emailBorderColor = emailBorder.interpolate({
		inputRange: [0, 1],
		outputRange: ['#E2E8F0', Colors.linguaPurple],
	});

	const validateEmail = (text: string) => {
		setEmail(text);
		if (text && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text)) {
			setEmailError('Please enter a valid email');
		} else {
			setEmailError('');
		}
	};

	const handleSignIn = async () => {
		if (!email || emailError) return;

		setIsLoading(true);
		await new Promise((r) => setTimeout(r, 900));
		setIsLoading(false);
		setShowVerification(true);
	};

	return (
		<SafeAreaView style={{ flex: 1, backgroundColor: Colors.background }}>
			<KeyboardAvoidingView
				style={{ flex: 1 }}
				behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
				keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 24}>
				<Animated.View style={{ flex: 1, opacity: fadeAnim }}>
					<View className="flex-1 px-6 pt-1 pb-4">
						{/* Back Button */}
						<Pressable
							onPress={() => router.back()}
							style={({ pressed }) => ({ opacity: pressed ? 0.5 : 1 })}>
							<View className="w-10 h-10 items-center justify-center mb-1">
								<Ionicons
									name="chevron-back"
									size={24}
									color={Colors.textPrimary}
								/>
							</View>
						</Pressable>

						{/* Header */}
						<Text className="font-poppins-bold text-[26px] text-text-primary mb-0.5 tracking-tight">
							Welcome back
						</Text>
						<Text className="font-poppins-regular text-[15px] text-text-secondary">
							Sign in to continue learning ✨
						</Text>

						{/* Mascot */}
						<View className="items-center my-3">
							<Image
								source={images.mascotAuth}
								className="w-[140px] h-[140px]"
								resizeMode="contain"
							/>
						</View>

						{/* Email */}
						<View className="mb-5">
							<Text className="font-poppins-medium text-sm text-text-primary mb-1.5">
								Email
							</Text>
							<Animated.View
								style={[
									{
										flexDirection: 'row',
										alignItems: 'center',
										borderWidth: 1.5,
										borderRadius: 14,
										paddingHorizontal: 16,
										paddingVertical: Platform.OS === 'ios' ? 14 : 12,
										backgroundColor: Colors.background,
										borderColor: emailBorderColor,
									},
								]}>
								<TextInput
									value={email}
									onChangeText={validateEmail}
									placeholder="alex@gmail.com"
									placeholderTextColor={Colors.textSecondary}
									keyboardType="email-address"
									autoCapitalize="none"
									autoCorrect={false}
									style={{
										fontFamily: 'Poppins-Regular',
										fontSize: 15,
										color: Colors.textPrimary,
										padding: 0,
										flex: 1,
									}}
									onFocus={() => animateFocus(emailBorder, true)}
									onBlur={() => animateFocus(emailBorder, false)}
								/>
								{email.length > 0 && !emailError && (
									<Ionicons name="checkmark-circle" size={20} color="#10B981" />
								)}
								{emailError ?
									<Ionicons name="alert-circle" size={20} color="#EF4444" />
								:	null}
							</Animated.View>
							{emailError ?
								<Text className="font-poppins-regular text-xs text-error mt-1 ml-0.5">
									{emailError}
								</Text>
							:	null}
						</View>

						{/* CTA Button */}
						<Pressable
							onPress={handleSignIn}
							disabled={isLoading}
							style={({ pressed }) => [
								{
									borderRadius: 16,
									alignItems: 'center',
									justifyContent: 'center',
									paddingVertical: 17,
									shadowColor: Colors.linguaPurple,
									shadowOffset: { width: 0, height: 6 },
									shadowOpacity: 0.3,
									shadowRadius: 14,
									elevation: 7,
									backgroundColor:
										pressed ? Colors.linguaDeepPurple : Colors.linguaPurple,
								},
							]}>
							{isLoading ?
								<ActivityIndicator color="#fff" size="small" />
							:	<Text className="font-poppins-semibold text-[17px] text-white tracking-wide">
									Sign In
								</Text>
							}
						</Pressable>

						{/* Divider */}
						<View className="flex-row items-center my-5">
							<View className="flex-1 h-px bg-border" />
							<Text className="font-poppins-regular text-[13px] text-text-secondary mx-3">
								or continue with
							</Text>
							<View className="flex-1 h-px bg-border" />
						</View>

						{/* Social Buttons */}
						{SOCIAL_BUTTONS.map(({ icon, label }, idx) => (
							<Pressable
								key={idx}
								style={({ pressed }) => [
									{
										opacity: pressed ? 0.65 : 1,
										marginBottom: idx < 2 ? 12 : 28,
									},
								]}>
								<View className="social-btn">
									{icon()}
									<Text className="social-btn-text ml-2.5">{label}</Text>
								</View>
							</Pressable>
						))}

						{/* Footer */}
						<View className="flex-row justify-center items-center">
							<Text className="font-poppins-regular text-sm text-text-secondary">
								Don't have an account?{' '}
							</Text>
							<Pressable
								onPress={() => router.replace('/(auth)/sign-up')}
								hitSlop={8}
								style={({ pressed }) => ({ opacity: pressed ? 0.6 : 1 })}>
								<Text className="font-poppins-semibold text-sm text-lingua-purple">
									Sign up
								</Text>
							</Pressable>
						</View>
					</View>
				</Animated.View>
			</KeyboardAvoidingView>

			<VerificationModal
				visible={showVerification}
				onClose={() => setShowVerification(false)}
				email={email || 'your email'}
			/>
		</SafeAreaView>
	);
}
