import React from 'react';
import { StyleSheet, Text as RNText } from 'react-native';
import { useTheme } from '../../context/ThemeContext';

function Text({ children, style, variant = 'body' }) {
	const { colors } = useTheme();
	const styles = createStyles(colors);
	return <RNText style={[styles.text, styles[variant], style]}>{children}</RNText>;
}

function createStyles(colors) {
	return StyleSheet.create({
		text: {
			color: colors.text,
		},
		body: {
			fontSize: 14,
			lineHeight: 20,
		},
		title: {
			fontSize: 24,
			fontWeight: '700',
			lineHeight: 32,
		},
		label: {
			fontSize: 13,
			fontWeight: '600',
		},
		helper: {
			fontSize: 12,
			color: colors.mutedText,
		},
	});
}

export default Text;
