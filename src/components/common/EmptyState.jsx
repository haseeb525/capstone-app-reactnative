import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Button from '../primitives/Button';
import { useTheme } from '../../context/ThemeContext';

function EmptyState({ title = 'Nothing here yet', description, actionLabel, onAction }) {
	const { colors } = useTheme();
	const styles = createStyles(colors);
	return (
		<View style={styles.container}>
			<Text style={styles.title}>{title}</Text>
			{description ? <Text style={styles.description}>{description}</Text> : null}
			{actionLabel ? (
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
			color: colors.text,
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

export default EmptyState;
