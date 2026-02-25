import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, SafeAreaView, StatusBar, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function App() {
  const [screen, setScreen] = useState('menu');
  const [cart, setCart] = useState([]);
  const [menu] = useState([
    { id: '1', name: 'Burger', description: 'Classic beef burger', price: 12, category: 'Mains', image: '🍔' },
    { id: '2', name: 'Pizza', description: 'Margherita pizza', price: 14, category: 'Mains', image: '🍕' },
    { id: '3', name: 'Salad', description: 'Fresh garden salad', price: 8, category: 'Starters', image: '🥗' },
    { id: '4', name: 'Fries', description: 'Crispy fries', price: 5, category: 'Sides', image: '🍟' },
    { id: '5', name: 'Soda', description: 'Coca Cola', price: 3, category: 'Drinks', image: '🥤' },
    { id: '6', name: 'Cake', description: 'Chocolate cake', price: 7, category: 'Desserts', image: '🍰' },
  ]);
  const [orders] = useState([
    { id: '1', table: 'Table 5', items: 3, total: 35, status: 'preparing', time: '10 min ago' },
    { id: '2', table: 'Table 2', items: 5, total: 62, status: 'ready', time: '5 min ago' },
    { id: '3', table: 'Table 8', items: 2, total: 24, status: 'completed', time: '15 min ago' },
  ]);

  const addToCart = (item) => { setCart([...cart, item]); };
  const cartTotal = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <View style={styles.header}>
        <Text style={styles.headerTitle}>🍔 Food Order & Pay</Text>
        <TouchableOpacity style={styles.cartBtn} onPress={() => setScreen('cart')}><Ionicons name="cart" size={24} color="#fff" /><View style={styles.cartBadge}><Text style={styles.cartBadgeText}>{cart.length}</Text></View></TouchableOpacity>
      </View>

      {screen === 'menu' && (
        <ScrollView style={styles.content}>
          {['Starters', 'Mains', 'Sides', 'Drinks', 'Desserts'].map(category => (
            <View key={category}>
              <Text style={styles.categoryTitle}>{category}</Text>
              {menu.filter(m => m.category === category).map(item => (
                <TouchableOpacity key={item.id} style={styles.menuItem} onPress={() => addToCart(item)}>
                  <Text style={styles.menuImage}>{item.image}</Text>
                  <View style={styles.menuInfo}><Text style={styles.menuName}>{item.name}</Text><Text style={styles.menuDesc}>{item.description}</Text></View>
                  <Text style={styles.menuPrice}>${item.price}</Text>
                </TouchableOpacity>
              ))}
            </View>
          ))}
        </ScrollView>
      )}

      {screen === 'cart' && (
        <View style={styles.cartContainer}>
          <ScrollView style={styles.cartItems}>
            {cart.length === 0 ? <Text style={styles.emptyCart}>Your cart is empty</Text> : cart.map((item, i) => (
              <View key={i} style={styles.cartItem}><Text style={styles.cartItemName}>{item.image} {item.name}</Text><Text style={styles.cartItemPrice}>${item.price}</Text></View>
            ))}
          </ScrollView>
          <View style={styles.cartFooter}>
            <View style={styles.cartTotal}><Text style={styles.totalLabel}>Total</Text><Text style={styles.totalPrice}>${cartTotal}</Text></View>
            <TouchableOpacity style={styles.payBtn}><Text style={styles.payBtnText}>Pay Now</Text></TouchableOpacity>
          </View>
        </View>
      )}

      {screen === 'orders' && (
        <ScrollView style={styles.content}>
          <Text style={styles.sectionTitle}>Active Orders</Text>
          {orders.map(order => (
            <View key={order.id} style={styles.orderCard}>
              <View style={styles.orderHeader}><Text style={styles.orderTable}>{order.table}</Text><View style={[styles.statusBadge, {backgroundColor: order.status === 'ready' ? '#10b98120' : order.status === 'preparing' ? '#f59e0b20' : '#66620'}]}><Text style={[styles.statusText, {color: order.status === 'ready' ? '#10b981' : order.status === 'preparing' ? '#f59e0b' : '#666'}]}>{order.status}</Text></View></View>
              <View style={styles.orderFooter}><Text style={styles.orderItems}>{order.items} items</Text><Text style={styles.orderTotal}>${order.total}</Text></View>
              <Text style={styles.orderTime}>{order.time}</Text>
            </View>
          ))}
        </ScrollView>
      )}

      <View style={styles.tabBar}>
        <TouchableOpacity style={[styles.tab, screen === 'menu' && styles.tabActive]} onPress={() => setScreen('menu')}><Ionicons name="restaurant" size={24} color={screen === 'menu' ? '#10b981' : '#666'} /><Text style={[styles.tabText, { color: screen === 'menu' ? '#10b981' : '#666' }]}>Menu</Text></TouchableOpacity>
        <TouchableOpacity style={[styles.tab, screen === 'cart' && styles.tabActive]} onPress={() => setScreen('cart')}><Ionicons name="cart" size={24} color={screen === 'cart' ? '#10b981' : '#666'} /><Text style={[styles.tabText, { color: screen === 'cart' ? '#10b981' : '#666' }]}>Cart ({cart.length})</Text></TouchableOpacity>
        <TouchableOpacity style={[styles.tab, screen === 'orders' && styles.tabActive]} onPress={() => setScreen('orders')}><Ionicons name="receipt" size={24} color={screen === 'orders' ? '#10b981' : '#666'} /><Text style={[styles.tabText, { color: screen === 'orders' ? '#10b981' : '#666' }]}>Orders</Text></TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0a0a0f' }, header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, backgroundColor: '#1a1a2e' }, headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#fff' }, cartBtn: { position: 'relative', padding: 8 }, cartBadge: { position: 'absolute', top: 0, right: 0, backgroundColor: '#ef4444', width: 18, height: 18, borderRadius: 9, alignItems: 'center', justifyContent: 'center' }, cartBadgeText: { color: '#fff', fontSize: 10, fontWeight: 'bold' }, content: { flex: 1, padding: 16 }, categoryTitle: { fontSize: 18, fontWeight: '600', color: '#fff', marginBottom: 12, marginTop: 8 }, menuItem: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#1a1a2e', borderRadius: 12, padding: 16, marginBottom: 12 }, menuImage: { fontSize: 32 }, menuInfo: { flex: 1, marginLeft: 12 }, menuName: { color: '#fff', fontWeight: '600' }, menuDesc: { color: '#666', fontSize: 12 }, menuPrice: { color: '#10b981', fontWeight: 'bold', fontSize: 16 }, cartContainer: { flex: 1 }, cartItems: { flex: 1, padding: 16 }, emptyCart: { color: '#666', textAlign: 'center', marginTop: 40 }, cartItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#1a1a2e', padding: 16, borderRadius: 12, marginBottom: 12 }, cartItemName: { color: '#fff' }, cartItemPrice: { color: '#10b981', fontWeight: '600' }, cartFooter: { padding: 16, backgroundColor: '#1a1a2e' }, cartTotal: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 }, totalLabel: { color: '#fff', fontSize: 18, fontWeight: '600' }, totalPrice: { color: '#10b981', fontSize: 24, fontWeight: 'bold' }, payBtn: { backgroundColor: '#10b981', padding: 16, borderRadius: 12, alignItems: 'center' }, payBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 16 }, sectionTitle: { fontSize: 18, fontWeight: '600', color: '#fff', marginBottom: 12 }, orderCard: { backgroundColor: '#1a1a2e', borderRadius: 12, padding: 16, marginBottom: 12 }, orderHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }, orderTable: { color: '#fff', fontWeight: '600', fontSize: 16 }, statusBadge: { paddingHorizontal: 12, paddingVertical: 4, borderRadius: 8 }, statusText: { fontSize: 12, fontWeight: '600', textTransform: 'capitalize' }, orderFooter: { flexDirection: 'row', justifyContent: 'space-between' }, orderItems: { color: '#666' }, orderTotal: { color: '#10b981', fontWeight: '600' }, orderTime: { color: '#666', fontSize: 12, marginTop: 8 }, tabBar: { flexDirection: 'row', borderTopWidth: 1, borderTopColor: '#222', paddingBottom: 20, paddingTop: 8 }, tab: { flex: 1, alignItems: 'center' }, tabText: { fontSize: 11, marginTop: 4 },
});
