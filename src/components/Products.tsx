import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  FlatList,
  Dimensions,
  Alert,
} from 'react-native';

const { width } = Dimensions.get('window');
const ITEM_WIDTH = width / 3;
const ITEM_HEIGHT = ITEM_WIDTH + 60;

const products = [
  {
    id: '1',
    name: 'Tai nghe Bluetooth',
    price: '450.000₫',
    image: 'https://cdn-icons-png.flaticon.com/512/1048/1048953.png',
  },
  {
    id: '2',
    name: 'Chuột Gaming',
    price: '390.000₫',
    image: 'https://cdn-icons-png.flaticon.com/512/237/237207.png',
  },
  {
    id: '3',
    name: 'Bàn phím cơ',
    price: '790.000₫',
    image: 'https://cdn-icons-png.flaticon.com/512/3064/3064197.png',
  },
  {
    id: '4',
    name: 'Đồng hồ thông minh',
    price: '1.200.000₫',
    image: 'https://cdn-icons-png.flaticon.com/512/992/992700.png',
  },
  {
    id: '5',
    name: 'Ốp điện thoại',
    price: '120.000₫',
    image: 'https://cdn-icons-png.flaticon.com/512/1040/1040238.png',
  },
  {
    id: '6',
    name: 'Loa mini',
    price: '560.000₫',
    image: 'https://cdn-icons-png.flaticon.com/512/149/149333.png',
  },
  {
    id: '7',
    name: 'Laptop Acer',
    price: '15.000.000₫',
    image: 'https://cdn-icons-png.flaticon.com/512/270/270798.png',
  },
  {
    id: '8',
    name: 'Điện thoại Samsung',
    price: '9.500.000₫',
    image: 'https://cdn-icons-png.flaticon.com/512/882/882747.png',
  },
  {
    id: '9',
    name: 'Túi đựng laptop',
    price: '250.000₫',
    image: 'https://cdn-icons-png.flaticon.com/512/1055/1055646.png',
  },
];

const Products: React.FC = () => {
  const handleBuy = (name: string) => {
    Alert.alert('🛒 Thông báo', `Bạn đã chọn mua: ${name}`);
  };

  const renderItem = ({ item }: { item: (typeof products)[0] }) => (
    <View style={styles.card}>
      <Image
        source={{ uri: item.image }}
        style={styles.image}
        resizeMode="contain"
      />
      <Text style={styles.name} numberOfLines={1}>
        {item.name}
      </Text>
      <Text style={styles.price}>{item.price}</Text>
      <TouchableOpacity
        style={styles.button}
        activeOpacity={0.8}
        onPress={() => handleBuy(item.name)}
      >
        <Text style={styles.buttonText}>Mua ngay</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>✨ Sản phẩm nổi bật ✨</Text>

      <FlatList
        data={products}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        numColumns={3}
        contentContainerStyle={styles.grid}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F4F4',
    paddingTop: 40,
  },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
    color: '#264653',
  },
  grid: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    width: ITEM_WIDTH,
    height: ITEM_HEIGHT,
    backgroundColor: '#fff',
    borderWidth: 0.5,
    borderColor: '#ddd',
    borderRadius: 10,
    margin: 2,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  image: {
    width: 60,
    height: 60,
    marginBottom: 5,
  },
  name: {
    fontSize: 13,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
    marginHorizontal: 4,
  },
  price: {
    fontSize: 12,
    color: '#E76F51',
    marginTop: 4,
    marginBottom: 6,
  },
  button: {
    backgroundColor: '#2A9D8F',
    borderRadius: 6,
    paddingVertical: 4,
    paddingHorizontal: 8,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 12,
  },
});

export default Products;
