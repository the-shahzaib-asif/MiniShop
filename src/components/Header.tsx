import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../Theme/color';
import { spacing } from '../Theme/spacing';

type Props = {
    title: string;
};

export default function Header({ title }: Props) {
    return (
        <View style={styles.header}>
            <Text style={styles.title}>{title}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    header: {
        paddingTop: spacing.md,
        paddingBottom: spacing.md,
        paddingHorizontal: spacing.lg,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    title: {
        fontSize: 18,
        fontWeight: '800',
        letterSpacing: 1.5,
        color: colors.text,
        textTransform: 'uppercase',
    },
});