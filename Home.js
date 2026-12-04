import React from 'react';
import {StyleSheet, Text, View, FlatList, TouchableOpacity, Alert, StatusBar,} from 'react-native';
import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';
import Snacks from './components/Snacks';
import { datasource } from './Data.js';

const Home = ({ navigation }) => {
    const renderItem = ({ item, index }) => {
        return (
            <Snacks
                name={item.name}
                price={item.price}
                tag={item.tag}
                onPress={() => {
                    navigation.navigate('Edit', {
                        index: index,
                        name: item.name,
                        price: item.price,
                        tag: item.tag,
                    });
                }}
            />
        );
    };

    return (
        <View style={styles.container}>
            <StatusBar />

            <View style={styles.headerBox}>
                <View style={styles.headerTopRow}>
                    <MaterialCommunityIcons name="cupcake" size={24} color="#4a352f" />
                    <Text style={styles.headerTitle}>Bubble Tea & Snack Log</Text>
                </View>
                <Text style={styles.headerSubtitle}>Treats, Sweetness & Spend</Text>
            </View>

            <FlatList
                data={datasource}
                renderItem={renderItem}
                keyExtractor={(item, index) => item.name + index}
                contentContainerStyle={styles.listContainer}
            />

            <View style={styles.buttonSection}>
                <TouchableOpacity
                    style={styles.addButton}
                    onPress={() => {
                        navigation.navigate('Add');
                    }}
                >
                    <Ionicons name="add-circle-outline" size={20} color="#ffffff" />
                    <Text style={styles.buttonText}>Add Order</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.calcButton}
                    onPress={() => {
                        let totalItems = datasource.length;
                        let totalSpent = 0;

                        datasource.forEach((entry) => {
                            totalSpent = totalSpent + (+entry.price);
                        });

                        let avgPrice = 0;
                        if (totalItems > 0) {
                            avgPrice = totalSpent / totalItems;
                        }

                        Alert.alert(
                            'Overall Summary',
                            'Total Items: ' +
                            totalItems +
                            '\nTotal Spent: $' +
                            totalSpent +
                            '\nAverage Price: $' +
                            avgPrice
                        );
                    }}
                >
                    <Ionicons name="calculator-outline" size={20} color="#ffffff" />
                    <Text style={styles.buttonText}>Overall Calculation</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fdf6f0',
        paddingTop: 40,
    },
    headerBox: {
        backgroundColor: '#fce4ec',
        borderWidth: 1,
        borderColor: '#f4c2d2',
        borderRadius: 12,
        padding: 16,
        marginHorizontal: 16,
        marginBottom: 12,
        alignItems: 'center',
    },
    headerTopRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    headerTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#4a352f',
    },
    headerSubtitle: {
        fontSize: 13,
        color: '#7a625a',
        marginTop: 4,
    },
    listContainer: {
        paddingHorizontal: 16,
        paddingBottom: 10,
    },
    buttonSection: {
        paddingHorizontal: 16,
        paddingBottom: 20,
    },
    addButton: {
        backgroundColor: '#d97b93',
        borderRadius: 10,
        padding: 12,
        marginTop: 10,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 8,
    },
    calcButton: {
        backgroundColor: '#5c8d76',
        borderRadius: 10,
        padding: 12,
        marginTop: 10,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 8,
    },
    buttonText: {
        color: '#ffffff',
        fontSize: 16,
        fontWeight: 'bold',
    },
});

export default Home;