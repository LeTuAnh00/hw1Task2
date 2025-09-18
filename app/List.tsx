import React, { useEffect, useState } from "react";
import {
  SafeAreaView,
  Text,
  FlatList,
  View,
  ActivityIndicator,
  StyleSheet,
} from "react-native";

export default function ListScreen() {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/todos")
      .then((res) => res.json())
      .then((json) => setData(json.slice(0, 20))) // lấy 20 item thôi
      .catch((e) => setError(String(e)))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <SafeAreaView style={styles.centered}>
        <ActivityIndicator size="large" />
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView style={styles.centered}>
        <Text>Error: {error}</Text>
      </SafeAreaView>
    );
  }

  const renderItem = ({ item }: any) => (
    <View style={styles.card}>
      <Text>User id: {item.userId}</Text>
      <Text>Id: {item.id}</Text>
      <Text numberOfLines={2}>Title: {item.title}</Text>
      <Text>Completed: {item.completed ? "true" : "false"}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.listContainer}>
      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={(item) => String(item.id)}
        numColumns={2} // hiển thị dạng grid 2 cột
        columnWrapperStyle={{ justifyContent: "space-between" }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  listContainer: { flex: 1, padding: 10 },
  centered: { flex: 1, justifyContent: "center", alignItems: "center" },
  card: {
    backgroundColor: "#D2A679",
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#555",
    flex: 1,
    marginHorizontal: 4,
  },
});
