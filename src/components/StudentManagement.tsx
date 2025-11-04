import React, { useState, useMemo } from 'react';
import {
    View,
    Text,
    TextInput,
    Button,
    FlatList,
    Alert,
    Keyboard,
    TouchableOpacity,
    StyleSheet,
} from 'react-native';

interface Student {
    id: number;
    name: string;
    age: number;
    grade: number;
}

const initialStudents: Student[] = [
    { id: 1, name: 'Nguyen Van A', age: 20, grade: 9.0 },
    { id: 2, name: 'Tran Thi B', age: 18, grade: 7.5 },
    { id: 3, name: 'Le Van C', age: 22, grade: 8.5 },
    { id: 4, name: 'Pham Thi D', age: 19, grade: 6.0 },
    { id: 5, name: 'Do Van E', age: 21, grade: 9.5 },
];

const StudentManagement: React.FC = () => {
    const [students, setStudents] = useState<Student[]>(initialStudents);

    // form
    const [name, setName] = useState('');
    const [age, setAge] = useState('');
    const [grade, setGrade] = useState('');
    const [editId, setEditId] = useState<number | null>(null);

    // search & filter
    const [searchQuery, setSearchQuery] = useState('');
    const [onlyHighGrade, setOnlyHighGrade] = useState(false);

    const addStudent = () => {
        if (!name.trim() || !age.trim() || !grade.trim()) {
            Alert.alert('Lỗi', 'Nhập đủ');
            return;
        }
        const newId =
            students.length > 0 ? Math.max(...students.map(s => s.id)) + 1 : 1;
        setStudents([
            ...students,
            {
                id: newId,
                name: name.trim(),
                age: parseInt(age, 10),
                grade: parseFloat(grade),
            },
        ]);
        setName('');
        setAge('');
        setGrade('');
        Keyboard.dismiss();
    };

    const onEdit = (id: number) => {
        const s = students.find(x => x.id === id);
        if (!s) return;
        setEditId(id);
        setName(s.name);
        setAge(String(s.age));
        setGrade(String(s.grade));
    };

    const updateStudent = () => {
        if (editId === null) return;
        if (!name.trim() || !age.trim() || !grade.trim()) {
            Alert.alert('Lỗi', 'Nhập đủ');
            return;
        }
        setStudents(
            students.map(s =>
                s.id === editId
                    ? {
                          ...s,
                          name: name.trim(),
                          age: parseInt(age, 10),
                          grade: parseFloat(grade),
                      }
                    : s,
            ),
        );
        setEditId(null);
        setName('');
        setAge('');
        setGrade('');
        Keyboard.dismiss();
    };

    const onDelete = (id: number) => {
        const s = students.find(x => x.id === id);
        if (!s) return;
        Alert.alert('Xác nhận', `Bạn có chắc muốn xóa "${s.name}"?`, [
            { text: 'Hủy', style: 'cancel' },
            {
                text: 'Xóa',
                style: 'destructive',
                onPress: () => setStudents(students.filter(x => x.id !== id)),
            },
        ]);
    };

    const sortByGradeDesc = () =>
        setStudents([...students].sort((a, b) => b.grade - a.grade));

    const displayedStudents = useMemo(() => {
        let list = students.slice();
        const q = searchQuery.trim().toLowerCase();
        if (q.length > 0)
            list = list.filter(s => s.name.toLowerCase().includes(q));
        if (onlyHighGrade) list = list.filter(s => s.grade >= 8);
        return list;
    }, [students, searchQuery, onlyHighGrade]);

    const countGt8 = useMemo(
        () => students.filter(s => s.grade > 8).length,
        [students],
    );

    return (
        <View style={styles.container}>
            <Text style={styles.title}>QUẢN LÝ HỌC SINH</Text>

            <TextInput
                style={styles.input}
                placeholder="Tên"
                value={name}
                onChangeText={setName}
            />
            <TextInput
                style={styles.input}
                placeholder="Tuổi"
                value={age}
                onChangeText={setAge}
                keyboardType="numeric"
            />
            <TextInput
                style={styles.input}
                placeholder="Điểm"
                value={grade}
                onChangeText={setGrade}
                keyboardType="numeric"
            />

            {editId ? (
                <View
                    style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                    }}
                >
                    <Button title="Cập nhật" onPress={updateStudent} />
                    <Button
                        title="Hủy"
                        onPress={() => {
                            setEditId(null);
                            setName('');
                            setAge('');
                            setGrade('');
                        }}
                    />
                </View>
            ) : (
                <Button title="Thêm học sinh" onPress={addStudent} />
            )}

            <View style={{ height: 12 }} />
            <TextInput
                style={styles.input}
                placeholder="Tìm theo tên..."
                value={searchQuery}
                onChangeText={setSearchQuery}
            />
            <View style={{ height: 8 }} />
            <View
                style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                }}
            >
                <Button
                    title={onlyHighGrade ? 'Hiện tất cả' : 'Lọc điểm >= 8'}
                    onPress={() => setOnlyHighGrade(v => !v)}
                />
                <Button
                    title="Sắp xếp theo điểm (giảm dần)"
                    onPress={sortByGradeDesc}
                />
            </View>

            <Text style={styles.count}>
                Số học sinh có điểm lớn hơn 8: {countGt8}
            </Text>

            <Text style={styles.subtitle}>Danh sách học sinh</Text>
            <FlatList
                data={displayedStudents}
                keyExtractor={item => item.id.toString()}
                ListEmptyComponent={() => (
                    <Text style={{ textAlign: 'center', marginTop: 12 }}>
                        Không có kết quả
                    </Text>
                )}
                renderItem={({ item, index }) => (
                    <View style={styles.row}>
                        <Text style={styles.index}>{index + 1}.</Text>
                        <View style={{ flex: 1 }}>
                            <Text style={styles.name}>{item.name}</Text>
                            <Text>
                                Tuổi: {item.age} — Điểm: {item.grade}
                            </Text>
                        </View>
                        <View style={styles.actions}>
                            <TouchableOpacity onPress={() => onEdit(item.id)}>
                                <Text style={styles.edit}>Sửa</Text>
                            </TouchableOpacity>
                            <TouchableOpacity onPress={() => onDelete(item.id)}>
                                <Text style={styles.delete}>Xóa</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                )}
            />
        </View>
    );
};

export default StudentManagement;

const styles = StyleSheet.create({
    container: { flex: 1, padding: 12, backgroundColor: '#fff' },
    title: {
        fontSize: 18,
        fontWeight: '700',
        textAlign: 'center',
        marginBottom: 8,
    },
    input: {
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 8,
        padding: 10,
        marginBottom: 8,
    },
    subtitle: { marginTop: 12, fontSize: 16, fontWeight: '600' },
    count: { textAlign: 'center', marginVertical: 8, fontWeight: '600' },
    row: {
        flexDirection: 'row',
        padding: 12,
        borderBottomWidth: 1,
        borderColor: '#eee',
        alignItems: 'center',
    },
    index: { width: 28, fontWeight: '700' },
    name: { fontWeight: '600' },
    actions: { flexDirection: 'row' },
    edit: { color: 'blue', marginRight: 12 },
    delete: { color: 'red' },
});
