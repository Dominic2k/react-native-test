import {
    StyleSheet,
    Text,
    View,
    TextInput,
    TouchableOpacity,
    FlatList,
    Alert,
} from 'react-native';
import React, { useState, useMemo } from 'react';

interface Contact {
    id: number;
    name: string;
    phone: string;
}

const Contacts = () => {
    const [contacts, setContacts] = useState<Contact[]>([
        { id: 1, name: 'Dat Pham', phone: '0889333444' },
        { id: 2, name: 'Thu Hien', phone: '8839200542' },
    ]);
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [search, setSearch] = useState('');
    const [editId, setEditId] = useState<number | null>(null);

    const handleAddOrUpdate = () => {
        if (!name.trim() || !phone.trim()) {
            Alert.alert('Lỗi', 'Nhập đủ');
            return;
        }

        if (editId !== null) {
            setContacts(prev =>
                prev.map(c =>
                    c.id === editId
                        ? { ...c, name: name.trim(), phone: phone.trim() }
                        : c,
                ),
            );
            setEditId(null);
        } else {
            const newId = contacts.length
                ? Math.max(...contacts.map(c => c.id)) + 1
                : 1;
            setContacts(prev => [
                ...prev,
                { id: newId, name: name.trim(), phone: phone.trim() },
            ]);
        }

        setName('');
        setPhone('');
    };

    const handleEdit = (id: number) => {
        const c = contacts.find(x => x.id === id);
        if (!c) return;
        setEditId(id);
        setName(c.name);
        setPhone(c.phone);
    };

    const handleDelete = (id: number) => {
        const c = contacts.find(x => x.id === id);
        if (!c) return;
        Alert.alert('Xác nhận', `Bạn có chắc muốn xóa ${c.name}?`, [
            { text: 'Hủy' },
            {
                text: 'Xóa',
                style: 'destructive',
                onPress: () =>
                    setContacts(prev => prev.filter(x => x.id !== id)),
            },
        ]);
    };

    const filtered = useMemo(() => {
        const q = search.trim().toLowerCase();
        return q
            ? contacts.filter(c => c.name.toLowerCase().includes(q))
            : contacts;
    }, [contacts, search]);

    return (
        <View style={styles.container}>
            <Text style={styles.header}>Danh Bạ Cute</Text>

            <TextInput
                style={styles.input}
                placeholder="Nhập tên"
                value={name}
                onChangeText={setName}
            />
            <TextInput
                style={styles.input}
                placeholder="Nhập số điện thoại"
                keyboardType="phone-pad"
                value={phone}
                onChangeText={setPhone}
            />

            <TouchableOpacity
                style={styles.addButton}
                onPress={handleAddOrUpdate}
            >
                <Text style={styles.addText}>
                    {editId ? '💾 LƯU' : '➕ THÊM'}
                </Text>
            </TouchableOpacity>

            <TextInput
                style={styles.input}
                placeholder="Tìm kiếm..."
                value={search}
                onChangeText={setSearch}
            />

            <Text style={styles.subtitle}>Danh sách liên hệ</Text>
            <FlatList
                data={filtered}
                keyExtractor={item => String(item.id)}
                renderItem={({ item }) => (
                    <View style={styles.card}>
                        <Text>
                            👤 {item.name} — {item.phone}
                        </Text>
                        <View style={{ flexDirection: 'row' }}>
                            <TouchableOpacity
                                onPress={() => handleEdit(item.id)}
                            >
                                <Text style={{ marginRight: 12 }}>✏️Sửa</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                onPress={() => handleDelete(item.id)}
                            >
                                <Text>🗑️Xóa</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                )}
            />
        </View>
    );
};

export default Contacts;

const styles = StyleSheet.create({
    container: { flex: 1, padding: 18, backgroundColor: '#fff7fb' },
    header: {
        fontSize: 22,
        textAlign: 'center',
        fontWeight: '700',
        color: '#06c529ff',
        marginBottom: 12,
    },
    input: {
        backgroundColor: '#fff',
        padding: 12,
        borderRadius: 10,
        marginVertical: 6,
        borderWidth: 1,
        borderColor: '#9dc797ff',
    },
    addButton: {
        backgroundColor: '#3eb34dff',
        padding: 12,
        borderRadius: 10,
        alignItems: 'center',
        marginVertical: 8,
    },
    addText: { color: '#fff', fontWeight: '700' },
    subtitle: { marginTop: 8, fontWeight: '600' },
    card: {
        backgroundColor: '#ffe5ec',
        padding: 10,
        borderRadius: 10,
        marginVertical: 4,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
});
