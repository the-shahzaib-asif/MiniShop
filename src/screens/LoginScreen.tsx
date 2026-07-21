import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, KeyboardAvoidingView, Platform } from 'react-native';
import { useDispatch } from 'react-redux';
import { userLogin } from '../redux/authSlice';
import { colors } from '../Theme/color';
import { spacing } from '../Theme/spacing';
import TextField from '../components/TextField';
import PrimaryButton from '../components/PrimaryButton';
import { RootStackParamList } from '../navigation/type';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import ThirdButton from '../components/ThirdButton';

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;


export default function LoginScreen({ navigation }: Props) {
    const dispatch = useDispatch<any>();

    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [eyeIcon, setEyeIcon] = useState('false');

    const handleLogin = async () => {
        setError(null);

        if (!username.trim() || !password.trim()) {
            setError('Please enter username and password');
            return;
        }

        setLoading(true);
        const result = await dispatch(userLogin({ username: username.trim(), password: password.trim() }));
        setLoading(false);

        if (userLogin.fulfilled.match(result)) {
            navigation.replace('Home');
            console.log('LOGIN SUCCESS:', result.payload);
        } else {
            setError((result.payload as string) || 'Login failed');
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
                <View style={styles.content}>
                    <View style={styles.accentBar} />
                    <Text style={styles.title}>Welcome Back</Text>
                    <Text style={styles.subtitle}>Login to continue exploring MiniShop</Text>

                    <TextField
                        label="USERNAME"
                        placeholder="emilys"
                        value={username}
                        onChangeText={setUsername}
                        autoCapitalize="none"
                    />

                    <TextField
                        label="PASSWORD"
                        placeholder="••••••••"
                        value={password}
                        onChangeText={setPassword}
                        secureTextEntry={!eyeIcon}
                        rightElement={
                            <ThirdButton
                                title={eyeIcon === 'false' ? 'Show' : 'Hide'}
                                onPress={() => setEyeIcon(eyeIcon === 'false' ? 'true' : 'false')}
                            />
                        }
                    />
                  

                    {error ? <Text style={styles.error}>{error}</Text> : null}

                    <PrimaryButton
                        title="Login"
                        loading={loading}
                        onPress={handleLogin}
                        style={{ marginTop: spacing.md }}
                    />
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background },
    flex: { flex: 1 },
    content: { flex: 1, justifyContent: 'center', paddingHorizontal: spacing.lg },
    accentBar: {
        width: 40,
        height: 4,
        borderRadius: 2,
        backgroundColor: colors.primary,
        marginBottom: spacing.md,
    },
    title: {
        fontSize: 30,
        fontWeight: '800',
        color: colors.text,
        marginBottom: spacing.xs,
    },
    subtitle: {
        fontSize: 15,
        color: colors.textSecondary,
        marginBottom: spacing.xl,
        lineHeight: 22,
    },
    error: {
        color: colors.red,
        fontSize: 13,
        marginBottom: spacing.sm,
        textAlign: 'center',
    },
});