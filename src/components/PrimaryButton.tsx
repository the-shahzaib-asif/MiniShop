import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator, ViewStyle } from 'react-native';
import { colors } from '../Theme/color';
import { spacing } from '../Theme/spacing';
import { radius } from '../Theme/radius';

type Props = {
    title: string;
    onPress: () => void;
    loading?: boolean;
    style?: ViewStyle;
};

export default function PrimaryButton({ title, onPress, loading, style }: Props) {
    return (
        <TouchableOpacity
            style={[styles.button, style, loading && styles.disabled]}
            onPress={onPress}
            disabled={loading}
            activeOpacity={0.8}
        >
            {loading ? <ActivityIndicator color={colors.white} /> : <Text style={styles.text}>{title}</Text>}
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    button: {
        backgroundColor: colors.primary,
        height: 52,
        borderRadius: radius.md,
        alignItems: 'center',
        justifyContent: 'center',
    },
    disabled: {
        opacity: 0.6,
    },
    text: {
        color: colors.white,
        fontSize: 16,
        fontWeight: '700',
    },
});