import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TextInputProps } from 'react-native';
import { colors } from '../Theme/color';
import { spacing } from '../Theme/spacing';
import { radius } from '../Theme/radius';

type Props = TextInputProps & {
    label: string;
    rightElement?: React.ReactNode;
};

export default function TextField({ label, rightElement, ...rest }: Props) {
    const [isFocused, setIsFocused] = useState(false);

    return (
        <View style={styles.wrapper}>
            <Text style={styles.label}>{label}</Text>
            <View style={[styles.inputRow, isFocused && styles.inputFocused]}>
                <TextInput
                    style={styles.input}
                    placeholderTextColor={colors.placeholder}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    {...rest}
                />
                {rightElement}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    wrapper: { marginBottom: spacing.md },
    label: {
        color: colors.textSecondary,
        fontSize: 12,
        fontWeight: '700',
        letterSpacing: 1,
        marginBottom: spacing.xs,
    },
    inputRow: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.card,
        borderWidth: 1.5,
        borderColor: colors.border,
        borderRadius: radius.md,
        paddingHorizontal: spacing.md,
    },
    inputFocused: {
        borderColor: colors.primary,
    },
    input: {
        flex: 1,
        height: 52,
        color: colors.text,
        fontSize: 15,
    },
});