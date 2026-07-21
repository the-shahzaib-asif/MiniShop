import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle } from 'react-native';
import { colors } from '../Theme/color';
import { radius } from '../Theme/radius';

type Props = {
    title: string;
    onPress: () => void;
    style?: ViewStyle;
};

export default function SecondaryButton({ title, onPress, style }: Props) {
    return (
        <TouchableOpacity
            style={[styles.button, style]}
            onPress={onPress}
            activeOpacity={0.8}
        >
            <Text style={styles.text}>{title}</Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    button: {
        height: 52,
        borderRadius: radius.md,
        borderWidth: 1.5,
        borderColor: colors.border,
        alignItems: 'center',
        justifyContent: 'center',
    },
    text: {
        color: colors.text,
        fontSize: 16,
        fontWeight: '600',
    },
});