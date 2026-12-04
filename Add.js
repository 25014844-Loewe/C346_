import React, { useState } from 'react';
import { StyleSheet, View, Text, TextInput, TouchableOpacity } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { Ionicons } from '@expo/vector-icons';
import { datasource } from './Data.js';

const Add = ({ navigation }) => {
    const [name, setName] = useState('');
    const [price, setPrice] = useState('');
    const [tag, setTag] = useState('50% Sugar - 5/5');

    return (
        <View style={styles.container}>
            <View style={styles.headerBox}>
                <View style={styles.headerRow}>
                    <Ionicons name="add-circle-outline" size={22} color="#4a352f" />
                    <Text style={styles.headingText}>Add Order</Text>
                </View>
            </View>

            <View style={styles.formCard}>
                <Text style={styles.label}>Drink or Snack Name:</Text>
                <TextInput
                    style={styles.input}
                    onChangeText={(text) => setName(text)}
                />

                <Text style={styles.label}>Price ($):</Text>
                <TextInput
                    style={styles.input}
                    keyboardType="numeric"
                    onChangeText={(text) => setPrice(text)}
                />

                <Text style={styles.label}>Sweetness / Rating / Treat Tag:</Text>
                <View style={styles.pickerBox}>
                    <Picker
                        selectedValue={tag}
                        onValueChange={(value) => setTag(value)}
                    >
                        <Picker.Item label="50% Sugar - 5/5" value="50% Sugar - 5/5" />
                        <Picker.Item label="25% Sugar - 4/5" value="25% Sugar - 4/5" />
                        <Picker.Item label="0% Sugar - 4/5" value="0% Sugar - 4/5" />
                        <Picker.Item label="Snack Treat - 5/5" value="Snack Treat - 5/5" />
                        <Picker.Item label="Snack Treat - 4/5" value="Snack Treat - 4/5" />
                    </Picker>
                </View>

                <TouchableOpacity
                    style={styles.submitButton}
                    onPress={() => {
                        let item = {
                            name: name,
                            price: +price,
                            tag: tag,
                        };
                        datasource.push(item);
                        navigation.navigate('Home');
                    }}
                >
                    <Ionicons name="checkmark-circle-outline" size={20} color="#ffffff" />
                    <Text style={styles.buttonText}>Submit</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fdf6f0',
        padding: 20,
        paddingTop: 45,
    },
    headerBox: {
        backgroundColor: '#fce4ec',
        borderWidth: 1,
        borderColor: '#f4c2d2',
        borderRadius: 12,
        padding: 14,
        marginBottom: 16,
        alignItems: 'center',
    },
    headerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    headingText: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#4a352f',
    },
    formCard: {
        backgroundColor: '#fffdf9',
        borderWidth: 1,
        borderColor: '#e6cfc2',
        borderRadius: 12,
        padding: 16,
    },
    label: {
        fontSize: 15,
        fontWeight: 'bold',
        color: '#4a352f',
        marginBottom: 6,
        marginTop: 10,
    },
    input: {
        borderWidth: 1,
        borderColor: '#d4b8aa',
        borderRadius: 8,
        backgroundColor: '#ffffff',
        padding: 10,
        fontSize: 16,
        color: '#4a352f',
    },
    pickerBox: {
        borderWidth: 1,
        borderColor: '#d4b8aa',
        borderRadius: 8,
        backgroundColor: '#ffffff',
    },
    submitButton: {
        backgroundColor: '#5c8d76',
        borderRadius: 10,
        padding: 12,
        marginTop: 22,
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

export default Add;