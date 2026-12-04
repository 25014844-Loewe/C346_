import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const Snacks = ({ name, price, tag, onPress }) => {
    const isSnack = tag.includes('Snack');

    return (
        <TouchableOpacity style={styles.card} onPress={onPress}>
            <View style={styles.row}>
                <View style={styles.iconBadge}>
                    <MaterialCommunityIcons
                        name={isSnack ? 'food-drumstick' : 'cup-water'}
                        size={22}
                        color={isSnack ? '#c96f4b' : '#5c8d76'}
                    />
                </View>

                <View style={styles.infoBox}>
                    <Text style={styles.nameText}>{name}</Text>
                    <Text style={styles.tagText}>{tag}</Text>
                </View>

                <View style={styles.priceBadge}>
                    <Text style={styles.priceText}>${price}</Text>
                </View>
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#fffdf9',
        borderWidth: 1,
        borderColor: '#e6cfc2',
        borderRadius: 12,
        padding: 14,
        marginBottom: 12,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    iconBadge: {
        backgroundColor: '#fdf6f0',
        borderWidth: 1,
        borderColor: '#e6cfc2',
        borderRadius: 10,
        padding: 8,
        marginRight: 12,
    },
    infoBox: {
        flex: 1,
    },
    nameText: {
        fontSize: 17,
        fontWeight: 'bold',
        color: '#4a352f',
    },
    tagText: {
        fontSize: 13,
        color: '#7a625a',
        marginTop: 4,
    },
    priceBadge: {
        backgroundColor: '#e8f3e8',
        borderWidth: 1,
        borderColor: '#b7d7b7',
        borderRadius: 8,
        paddingVertical: 6,
        paddingHorizontal: 10,
        marginLeft: 8,
    },
    priceText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#2e5e3e',
    },
});

export default Snacks;