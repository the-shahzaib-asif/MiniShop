import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { colors } from '../Theme/color';


type ThirdButtonProps = {
    title: string;
    onPress: () => void;
    color?: string;
    style?: any;
    fontSize?: number;
};

export default function ThirdButton({ title, onPress, color, style, fontSize = 15 }: ThirdButtonProps) {
    
    const activeTextColor = color || colors.text;
    return (
        <TouchableOpacity onPress={onPress} style={[styles.button, style]} activeOpacity={0.7}>
            <Text style={[styles.text, { color: activeTextColor, fontSize: fontSize }]}>{title}</Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    button: {
        paddingVertical: 8,
        paddingHorizontal: 12,
        alignItems: 'center',
        justifyContent: 'center',
    },
    text: {
        fontWeight: '600',
        letterSpacing: 0.2,
    },
});