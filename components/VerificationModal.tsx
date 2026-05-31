import { Colors } from "@/theme/colors";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import {
	KeyboardAvoidingView,
	Modal,
	Platform,
	Pressable,
	Text,
	TextInput,
	View,
} from "react-native";

interface VerificationModalProps {
	visible: boolean;
	onClose: () => void;
	email?: string;
}

const CODE_LENGTH = 6;

export default function VerificationModal({
	visible,
	onClose,
	email = "your email",
}: VerificationModalProps) {
	const router = useRouter();
	const [code, setCode] = useState<string[]>(Array(CODE_LENGTH).fill(""));
	const inputRefs = useRef<(TextInput | null)[]>([]);

	// Reset code when modal opens
	useEffect(() => {
		if (visible) {
			setCode(Array(CODE_LENGTH).fill(""));
			// Focus first input after modal animation completes
			setTimeout(() => {
				inputRefs.current[0]?.focus();
			}, 400);
		}
	}, [visible]);

	const handleChange = (text: string, index: number) => {
		// Only allow single digits
		const digit = text.replace(/[^0-9]/g, "").slice(-1);
		const newCode = [...code];
		newCode[index] = digit;
		setCode(newCode);

		if (digit && index < CODE_LENGTH - 1) {
			// Move to next input
			inputRefs.current[index + 1]?.focus();
		}

		// Auto-navigate when last digit is entered
		if (digit && index === CODE_LENGTH - 1) {
			const fullCode = newCode.join("");
			if (fullCode.length === CODE_LENGTH) {
				setTimeout(() => {
					onClose();
					router.replace("/");
				}, 300);
			}
		}
	};

	const handleKeyPress = (
		e: { nativeEvent: { key: string } },
		index: number
	) => {
		if (e.nativeEvent.key === "Backspace" && !code[index] && index > 0) {
			// Move to previous input on backspace when current is empty
			const newCode = [...code];
			newCode[index - 1] = "";
			setCode(newCode);
			inputRefs.current[index - 1]?.focus();
		}
	};

	return (
		<Modal
			visible={visible}
			transparent
			animationType="slide"
			onRequestClose={onClose}
		>
			<KeyboardAvoidingView
				behavior={Platform.OS === "ios" ? "padding" : "height"}
				style={{ flex: 1 }}
			>
				{/* Backdrop */}
				<Pressable
					onPress={onClose}
					style={{ flex: 1, backgroundColor: "rgba(0,0,0,0.4)" }}
				/>

				{/* Modal Content */}
				<View className="bg-background px-6 pt-8 pb-12 rounded-t-[28px]">
					{/* Handle bar */}
					<View className="w-10 h-1 bg-border rounded-full self-center mb-6" />

					{/* Close button */}
					<Pressable
						onPress={onClose}
						className="absolute top-4 right-4 w-8 h-8 rounded-full bg-surface items-center justify-center"
					>
						<Ionicons name="close" size={18} color={Colors.textSecondary} />
					</Pressable>

					{/* Title */}
					<Text className="text-h2 text-center mb-2">Check your email</Text>

					{/* Subtitle */}
					<Text className="text-body-md color-text-secondary text-center mb-8">
						We sent a verification code to{"\n"}
						{email}
					</Text>

					{/* Code Input */}
					<View className="flex-row justify-center gap-3 mb-8">
						{Array.from({ length: CODE_LENGTH }).map((_, index) => (
							<TextInput
								key={index}
								ref={(ref) => {
									inputRefs.current[index] = ref;
								}}
								value={code[index]}
								onChangeText={(text) => handleChange(text, index)}
								onKeyPress={(e) => handleKeyPress(e, index)}
								keyboardType="number-pad"
								maxLength={1}
								selectTextOnFocus
								style={{
									width: 48,
									height: 56,
									borderRadius: 12,
									borderWidth: code[index]? 2 : 1,
									borderColor: code[index]
										? Colors.linguaPurple
										: Colors.border,
									backgroundColor: Colors.background,
									textAlign: "center",
									fontSize: 24,
									fontFamily: "Poppins-SemiBold",
									color: Colors.textPrimary,
								}}
							/>
						))}
					</View>

					{/* Resend text */}
					<Text className="text-body-sm text-center">
						Didn't receive a code?{" "}
						<Text className="font-poppins-semibold color-lingua-purple">
							Resend
						</Text>
					</Text>
				</View>
			</KeyboardAvoidingView>
		</Modal>
	);
}
