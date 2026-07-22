import React from 'react';
import { View, Text, Image, StyleSheet,TouchableOpacity} from 'react-native';
import { colors } from '../Theme/color';
import { spacing } from '../Theme/spacing';
import { radius } from '../Theme/radius';

type Props = {
    title: string;
    price: number;
    thumbnail: string;
    onPress?: () => void;
};

export default function ProductCard({ title, price, thumbnail,onPress }: Props) {
    return (
        <TouchableOpacity onPress={onPress} style={styles.card}>
            
            <Image source={{ uri: thumbnail }} style={styles.image} />
            <Text style={styles.title} numberOfLines={1}>{title}</Text>
            <Text style={styles.price}>${price}</Text>
        
        </TouchableOpacity>
        
    );
}

const styles = StyleSheet.create({
    card: {
        flex: 1,
        backgroundColor: colors.card,
        borderRadius: radius.md,
        margin: spacing.xs,
        padding: spacing.sm,
    },
    image: { width: '100%', height: 120, borderRadius: radius.sm, marginBottom: spacing.xs },
    title: { color: colors.text, fontSize: 14, fontWeight: '600' },
    price: { color: colors.primary, fontSize: 15, fontWeight: '700', marginTop: 4 },
});