import React, { useEffect } from 'react';
import { View, Text, FlatList, Image, StyleSheet, SafeAreaView, ActivityIndicator } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { getProducts } from '../redux/productSlice';
import { colors } from '../Theme/color';
import { spacing } from '../Theme/spacing';
import { radius } from '../Theme/radius';
import Header from '../components/Header';
import ProductCard from '../components/ProductCard';

type Props = {
    navigation: any;
};

export default function HomeScreen({ navigation }: Props) {
    const dispatch = useDispatch<any>();
    const { items, loading, error } = useSelector((state: any) => state.products);

    useEffect(() => {
        dispatch(getProducts());
    }, []);

    if (loading) {
        return (
            <SafeAreaView style={styles.container}>
                <Header title="Products" />
                <ActivityIndicator style={{ marginTop: spacing.xl }} color={colors.primary} />
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.container}>
            <Header title="Products" />
            <FlatList
                data={items}
                keyExtractor={(item) => item.id.toString()}
                numColumns={2}
                contentContainerStyle={styles.list}
                renderItem={({ item }) => (
                    <ProductCard
                        title={item.title}
                        price={item.price}
                        thumbnail={item.thumbnail}
                        onPress={() => {
                            navigation.navigate('ProductDetails', { productId: item.id });
                        }}

                    />
                )}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background },
    list: { padding: spacing.sm },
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