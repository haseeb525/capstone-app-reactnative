import React from 'react';
import { StyleSheet, Text, TextInput as RNTextInput, View } from 'react-native';
import { useTheme } from '../../context/ThemeContext';

function TextInput({ label, style, inputStyle, ...props }) {
	const { colors } = useTheme();
	const styles = createStyles(colors);
	return (
		<View style={[styles.wrapper, style]}>
			{label ? <Text style={styles.label}>{label}</Text> : null}
			<RNTextInput
				placeholderTextColor={colors.mutedText}
				style={[styles.input, inputStyle]}
				{...props}
			/>
		</View>
	);
}

function createStyles(colors) {
	return StyleSheet.create({
		wrapper: {
			gap: 8,
		},
		label: {
			color: colors.text,
			fontSize: 13,
			fontWeight: '600',
		},
		input: {
			minHeight: 48,
			borderRadius: 14,
			borderWidth: 1,
			borderColor: colors.border,
			backgroundColor: colors.surface,
			color: colors.text,
			paddingHorizontal: 14,
			paddingVertical: 12,
			fontSize: 15,
		},
	});
}

export default TextInput;
