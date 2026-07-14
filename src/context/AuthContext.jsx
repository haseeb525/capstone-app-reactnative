import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { authStorageKey } from '../constants/config';

const AuthContext = createContext(null);

function AuthProvider({ children }) {
	const [session, setSession] = useState(null);
	const [isLoading, setIsLoading] = useState(true);

	useEffect(() => {
		let isMounted = true;

		async function loadSession() {
			try {
				const storedSession = await AsyncStorage.getItem(authStorageKey);

				if (!isMounted) {
					return;
				}

				setSession(storedSession ? JSON.parse(storedSession) : null);
			} finally {
				if (isMounted) {
					setIsLoading(false);
				}
			}
		}

		loadSession();

		return () => {
			isMounted = false;
		};
	}, []);

	async function signIn(email, password) {
		const nextSession = {
			user: {
				id: 'demo-user',
				name: 'Capstone Learner',
				email,
				password,
			},
		};

		setSession(nextSession);
		await AsyncStorage.setItem(authStorageKey, JSON.stringify(nextSession));
	}

	async function signOut() {
		setSession(null);
		await AsyncStorage.removeItem(authStorageKey);
	}

	async function updateUserProfile(nextFields) {
		if (!session?.user) {
			return;
		}

		const nextSession = {
			...session,
			user: {
				...session.user,
				...nextFields,
			},
		};

		setSession(nextSession);
		await AsyncStorage.setItem(authStorageKey, JSON.stringify(nextSession));
	}

	async function clearUserProfile() {
		if (!session?.user) {
			return;
		}

		const nextSession = {
			...session,
			user: {
				id: session.user.id,
				name: '',
				email: '',
				password: session.user.password,
				phone: '',
				bio: '',
			},
		};

		setSession(nextSession);
		await AsyncStorage.setItem(authStorageKey, JSON.stringify(nextSession));
	}

	const value = useMemo(
		() => ({
			session,
			user: session?.user ?? null,
			isAuthenticated: Boolean(session?.user),
			isLoading,
			signIn,
			signOut,
			updateUserProfile,
			clearUserProfile,
		}),
		[isLoading, session],
	);

	return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

function useAuth() {
	const context = useContext(AuthContext);

	if (!context) {
		throw new Error('useAuth must be used inside AuthProvider');
	}

	return context;
}

export { AuthProvider, useAuth };
