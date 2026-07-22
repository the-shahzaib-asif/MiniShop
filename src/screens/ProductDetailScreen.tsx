import React, { useEffect, useState } from 'react';
import { View, Text, Image, StyleSheet, SafeAreaView, ActivityIndicator, ScrollView } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/type';
import { fetchProductById } from '../api/productApi';
import { colors } from '../Theme/color';
import { spacing } from '../Theme/spacing';
import { radius } from '../Theme/radius';
import Header from '../components/Header';
import PrimaryButton from '../components/PrimaryButton';

type Props = NativeStackScreenProps<RootStackParamList, 'ProductDetails'>;

export default function ProductDetailScreen({ route }: Props) {
    const { productId } = route.params;

    const [product, setProduct] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadProduct = async () => {
            setLoading(true);
            const data = await fetchProductById(productId);
            setProduct(data);
            setLoading(false);
        };
        loadProduct();
    }, [productId]);

    if (loading) {
        return (
            <SafeAreaView style={styles.container}>
                <Header title="Product Details" />
                <ActivityIndicator style={{ marginTop: spacing.xl }} color={colors.primary} />
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.container}>
            <Header title="Product Details" />
            <ScrollView contentContainerStyle={styles.content}>
                <Image source={{ uri: product.thumbnail }} style={styles.image} />
                <Text style={styles.title}>{product.title}</Text>
                <Text style={styles.price}>${product.price}</Text>
                <Text style={styles.description}>{product.description}</Text>

                <PrimaryButton
                    title="Add to Cart"
                    onPress={() => console.log('Add to cart:', product.id)}
                    style={{ marginTop: spacing.lg }}
                />
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background },
    content: { padding: spacing.lg },
    image: { width: '100%', height: 250, borderRadius: radius.md, marginBottom: spacing.md },
    title: { fontSize: 22, fontWeight: '800', color: colors.text, marginBottom: spacing.xs },
    price: { fontSize: 20, fontWeight: '700', color: colors.primary, marginBottom: spacing.md },
    description: { fontSize: 15, color: colors.textSecondary, lineHeight: 22 },
});