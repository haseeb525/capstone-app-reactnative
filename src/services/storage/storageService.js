import AsyncStorage from '@react-native-async-storage/async-storage';

async function readJson(key, fallbackValue) {
	try {
		const storedValue = await AsyncStorage.getItem(key);
		return storedValue ? JSON.parse(storedValue) : fallbackValue;
	} catch {
		return fallbackValue;
	}
}

async function writeJson(key, value) {
	await AsyncStorage.setItem(key, JSON.stringify(value));
}

async function removeValue(key) {
	await AsyncStorage.removeItem(key);
}

export { readJson, removeValue, writeJson };
