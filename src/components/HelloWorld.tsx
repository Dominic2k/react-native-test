import React from 'react';
import { Text, View } from 'react-native';
import { StyleSheet } from 'react-native';

const HelloWorld = () => {
    return (
        <View style={styles.container}>
            <Text style={{fontSize: 30, fontWeight:'bold', color:'ff5722'}}>
                Hello Pham Duc Dat Hehe
            </Text>
        </View>
        );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f0f0f0',
    }
})

export default HelloWorld;