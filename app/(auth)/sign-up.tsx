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

type StrengthLevel = {
	score: number;
	label: string;
	color: string;
};

function getPasswordStrength(password: string): StrengthLevel {
	if (!password) return { score: 0, label: '', color: 'transparent' };
	let score = 0;
	if (password.length >= 8) score++;
	if (/[A-Z]/.test(password)) score++;
	if (/[0-9]/.test(password)) score++;
	if (/[^A-Za-z0-9]/.test(password)) score++;
	const levels: StrengthLevel[] = [
		{ score: 1, label: 'Weak', color: '#EF4444' },
		{ score: 2, label: 'Fair', color: '#F59E0B' },
		{ score: 3, label: 'Good', color: '#3B82F6' },
		{ score: 4, label: 'Strong', color: '#10B981' },
	];
	return levels[score - 1] ?? { score: 0, label: '', color: 'transparent' };
}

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

export default function SignUpScreen() {
	const router = useRouter();
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [showPassword, setShowPassword] = useState(false);
	const [showVerification, setShowVerification] = useState(false);
	const [isLoading, setIsLoading] = useState(false);
	const [emailError, setEmailError] = useState('');

	// --- Simple fade-in ---
	const fadeAnim = useRef(new Animated.Value(0)).current;

	// --- Input border focus colors ---
	const emailBorder = useRef(new Animated.Value(0)).current;
	const passwordBorder = useRef(new Animated.Value(0)).current;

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

	const passwordBorderColor = passwordBorder.interpolate({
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

	const handleSignUp = async () => {
		if (!email || emailError || !password) return;

		setIsLoading(true);
		await new Promise((r) => setTimeout(r, 900));
		setIsLoading(false);
		setShowVerification(true);
	};

	const passwordStrength = getPasswordStrength(password);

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
							Create your account
						</Text>
						<Text className="font-poppins-regular text-[15px] text-text-secondary">
							Start your language journey today ✨
						</Text>

						{/* Mascot */}
						<View className="items-center my-2">
							<Image
								source={images.mascotAuth}
								className="w-[130px] h-[130px]"
								resizeMode="contain"
							/>
						</View>

						{/* Email */}
						<View className="mb-3.5">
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

						{/* Password */}
						<View className="mb-0">
							<Text className="font-poppins-medium text-sm text-text-primary mb-1.5">
								Password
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
										borderColor: passwordBorderColor,
									},
								]}>
								<TextInput
									value={password}
									onChangeText={setPassword}
									placeholder="Enter your password"
									placeholderTextColor={Colors.textSecondary}
									secureTextEntry={!showPassword}
									autoCapitalize="none"
									autoCorrect={false}
									style={{
										fontFamily: 'Poppins-Regular',
										fontSize: 15,
										color: Colors.textPrimary,
										padding: 0,
										flex: 1,
									}}
									onFocus={() => animateFocus(passwordBorder, true)}
									onBlur={() => animateFocus(passwordBorder, false)}
								/>
								<Pressable
									onPress={() => setShowPassword(!showPassword)}
									hitSlop={10}
									style={({ pressed }) => ({ opacity: pressed ? 0.6 : 1 })}>
									<Ionicons
										name={showPassword ? 'eye-off-outline' : 'eye-outline'}
										size={22}
										color={Colors.textSecondary}
									/>
								</Pressable>
							</Animated.View>

							{/* Password strength bar */}
							{password.length > 0 && (
								<View className="flex-row items-center mt-2 gap-2">
									<View className="flex-row gap-1.5 flex-1">
										{[1, 2, 3, 4].map((i) => (
											<View
												key={i}
												className="flex-1 h-1 rounded-full"
												style={{
													backgroundColor:
														i <= passwordStrength.score
															? passwordStrength.color
															: '#E2E8F0',
												}}
											/>
										))}
									</View>
									{passwordStrength.label ?
										<Text
											className="font-poppins-medium text-xs min-w-[44px]"
											style={{ color: passwordStrength.color }}>
											{passwordStrength.label}
										</Text>
									:	null}
								</View>
							)}
						</View>

						{/* CTA Button */}
						<View className="mt-5">
							<Pressable
								onPress={handleSignUp}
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
										Sign Up
									</Text>
								}
							</Pressable>
						</View>

						{/* Divider */}
						<View className="flex-row items-center my-4">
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
								Already have an account?{' '}
							</Text>
							<Pressable
								onPress={() => router.replace('/(auth)/sign-in')}
								hitSlop={8}
								style={({ pressed }) => ({ opacity: pressed ? 0.6 : 1 })}>
								<Text className="font-poppins-semibold text-sm text-lingua-purple">
									Log in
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
