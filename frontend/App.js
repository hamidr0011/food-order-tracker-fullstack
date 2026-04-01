import React, { useEffect, useState } from 'react';
import Constants from 'expo-constants';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { FlatList, Pressable, StyleSheet, Text, View, NativeModules, Platform } from 'react-native';

const SERVER_PORT = '5010';
const scriptURL = NativeModules.SourceCode?.scriptURL || '';
const hostMatch = scriptURL.match(/(?:exp|http|https):\/\/([^:\/]+)(?::\d+)?/);
const hostUri = Constants.expoConfig?.hostUri || '';
const hostFromExpo = hostUri ? hostUri.split(':')[0] : '';
const rawHost = hostFromExpo || hostMatch?.[1] || 'localhost';
const isLoopback = rawHost === 'localhost' || rawHost === '127.0.0.1';
const host = isLoopback ? (Platform.OS === 'android' ? '10.0.2.2' : 'localhost') : rawHost;
const BASE_URL = `http://${host}:${SERVER_PORT}`;
const Stack = createNativeStackNavigator();

function OrderHistory({ navigation }) {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetch(`${BASE_URL}/orders`).then((r) => r.json()).then(setOrders);
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerWrap}>
        <Text style={styles.header}>Order History</Text>
        <Text style={styles.subHeader}>Track your previous deliveries</Text>
      </View>

      <FlatList
        data={orders}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={{ padding: 16, paddingTop: 8 }}
        renderItem={({ item }) => (
          <Pressable style={styles.card} onPress={() => navigation.navigate('Order Details', { order: item })}>
            <Text style={styles.title}>Order #{item.order_code}</Text>
            <Text style={styles.meta}>{item.date}</Text>
            <Text style={styles.total}>${item.total_price}</Text>
          </Pressable>
        )}
      />
    </SafeAreaView>
  );
}

function OrderDetails({ route }) {
  const { order } = route.params;
  return (
    <SafeAreaView style={styles.container}>
      <View style={[styles.card, { margin: 16, marginTop: 20 }]}> 
        <Text style={styles.title}>Order #{order.order_code}</Text>
        <Text style={styles.meta}>Date: {order.date}</Text>
        <Text style={styles.total}>Total: ${order.total_price}</Text>
      </View>
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerStyle: { backgroundColor: '#EEF3FA' }, headerShadowVisible: false }}>
        <Stack.Screen name="Order History" component={OrderHistory} />
        <Stack.Screen name="Order Details" component={OrderDetails} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#EEF3FA' },
  headerWrap: { paddingHorizontal: 18, paddingTop: 10 },
  header: { fontSize: 30, fontWeight: '800', color: '#0B1B37' },
  subHeader: { fontSize: 14, color: '#5A6F91', marginTop: 2 },
  card: {
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 14,
    marginBottom: 10,
    shadowColor: '#10203C',
    shadowOpacity: 0.07,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  title: { fontSize: 16, fontWeight: '800', color: '#10213E' },
  meta: { color: '#617593', marginTop: 4 },
  total: { marginTop: 8, color: '#0B57D0', fontWeight: '800' },
});


