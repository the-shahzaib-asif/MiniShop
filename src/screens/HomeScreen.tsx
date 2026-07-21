import React from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import { colors } from '../Theme/color';
import { spacing } from '../Theme/spacing';
import Header from '../components/Header';

export default function HomeScreen() {
    return (
        <SafeAreaView style={styles.container}>
            <Header title="Home" />
            <View style={styles.content}>
                <Text style={styles.text}>Welcome! Login successful 🎉</Text>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background },
    content: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: spacing.lg },
    text: { color: colors.text, fontSize: 18, fontWeight: '600' },
});