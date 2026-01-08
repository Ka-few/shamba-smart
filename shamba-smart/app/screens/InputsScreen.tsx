import React, { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Alert, FlatList, Pressable, StyleSheet, View } from "react-native";
import { Button, Card, Menu, Text, TextInput } from "react-native-paper";
import { addInput, getInputs } from "../storage/crud";
import { Input, InputCategory } from "../storage/db";

const categories: InputCategory[] = ["Vegetables", "Cereals", "Poultry"];

interface FormData {
  item: string;
  category: InputCategory;
  quantity: string;
  cost: string;
}

export default function InputsScreen() {
  const [inputs, setInputs] = useState<Input[]>([]);
  const [showMenu, setShowMenu] = useState(false);
  const { control, handleSubmit, reset } = useForm<FormData>({
    defaultValues: { item: "", category: "Vegetables", quantity: "", cost: "" },
  });

  // Load inputs on mount
  const load = async () => {
    const dbInputs = await getInputs();
    setInputs(dbInputs);
  };

  useEffect(() => {
    load();
  }, []);

  // Add input handler
  const onSubmit = async (data: FormData) => {
    if (!data.item || !data.cost || !data.quantity) {
      Alert.alert("Error", "Please fill all fields.");
      return;
    }

    await addInput({
      item: data.item,
      category: data.category,
      quantity: parseFloat(data.quantity),
      cost: parseFloat(data.cost),
      date: new Date().toISOString(),
    });

    reset(); // clear form
    load(); // refresh list
  };

  return (
    <View style={styles.container}>
      <Text variant="titleLarge" style={styles.title}>
        Farm Inputs
      </Text>

      {/* Form */}
      <View style={styles.form}>
        <Controller
          control={control}
          name="item"
          render={({ field: { onChange, value } }) => (
            <TextInput label="Item" value={value} onChangeText={onChange} mode="outlined" />
          )}
        />

        <Controller
          control={control}
          name="category"
          render={({ field: { onChange, value } }) => (
            <Menu
              visible={showMenu}
              onDismiss={() => setShowMenu(false)}
              anchor={
                <Pressable onPress={() => setShowMenu(true)}>
                  <TextInput
                    label="Category"
                    value={value}
                    mode="outlined"
                    editable={false}
                    right={<TextInput.Icon icon="chevron-down" />}
                  />
                </Pressable>
              }
            >
              {categories.map((cat) => (
                <Menu.Item
                  key={cat}
                  onPress={() => {
                    onChange(cat);
                    setShowMenu(false);
                  }}
                  title={cat}
                />
              ))}
            </Menu>
          )}
        />

        <Controller
          control={control}
          name="quantity"
          render={({ field: { onChange, value } }) => (
            <TextInput
              label="Quantity"
              value={value}
              onChangeText={onChange}
              keyboardType="numeric"
              mode="outlined"
            />
          )}
        />

        <Controller
          control={control}
          name="cost"
          render={({ field: { onChange, value } }) => (
            <TextInput
              label="Cost (KES)"
              value={value}
              onChangeText={onChange}
              keyboardType="numeric"
              mode="outlined"
            />
          )}
        />

        <Button mode="contained" onPress={handleSubmit(onSubmit)} style={styles.button}>
          Add Input
        </Button>
      </View>

      {/* List of inputs */}
      <FlatList
        data={inputs}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Card style={styles.card}>
            <Card.Content>
              <Text>{item.item} ({item.category})</Text>
              <Text>Qty: {item.quantity} | Cost: KES {item.cost}</Text>
              <Text>Date: {new Date(item.date).toLocaleDateString()}</Text>
            </Card.Content>
          </Card>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { marginBottom: 16 },
  form: { marginBottom: 24 },
  button: { marginTop: 12 },
  card: { marginBottom: 8 },
});
