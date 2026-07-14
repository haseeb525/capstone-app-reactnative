import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Button from '../primitives/Button';
import { useTheme } from '../../context/ThemeContext';

function ErrorState({ title = 'Something went wrong', description, actionLabel = 'Try again', onAction }) {
	const { colors } = useTheme();
	const styles = createStyles(colors);
	return (
		<View style={styles.container}>
			<Text style={styles.title}>{title}</Text>
			{description ? <Text style={styles.description}>{description}</Text> : null}
			{onAction ? (
				<View style={styles.buttonWrap}>
					<Button label={actionLabel} onPress={onAction} type="secondary" />
				</View>
			) : null}
		</View>
	);
}

function createStyles(colors) {
	return StyleSheet.create({
		container: {
			alignItems: 'center',
			justifyContent: 'center',
			paddingVertical: 24,
			paddingHorizontal: 20,
		},
		title: {
			color: colors.danger,
			fontSize: 20,
			fontWeight: '700',
			textAlign: 'center',
		},
		description: {
			marginTop: 8,
			color: colors.mutedText,
			fontSize: 14,
			lineHeight: 20,
			textAlign: 'center',
		},
		buttonWrap: {
			marginTop: 16,
		},
	});
}

export default ErrorState;
