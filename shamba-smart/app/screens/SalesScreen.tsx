import React, { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Alert, FlatList, Pressable, StyleSheet, View } from "react-native";
import { Button, Card, Menu, Text, TextInput } from "react-native-paper";
import { addSale, getSales } from "../storage/crud";
import { Sale } from "../storage/db";

const products = ["Vegetables", "Cereals", "Eggs", "Meat", "Milk", "Other"];

interface FormData {
  product: string;
  quantity: string;
  amount: string;
  market: string;
}

export default function SalesScreen() {
  const [sales, setSales] = useState<Sale[]>([]);
  const [showProductMenu, setShowProductMenu] = useState(false);
  const { control, handleSubmit, reset } = useForm<FormData>({
    defaultValues: { product: "Vegetables", quantity: "", amount: "", market: "" },
  });

  // Load sales on mount
  const load = async () => {
    const dbSales = await getSales();
    setSales(dbSales);
  };

  useEffect(() => {
    load();
  }, []);

  // Add sale handler
  const onSubmit = async (data: FormData) => {
    if (!data.product || !data.amount || !data.quantity) {
      Alert.alert("Error", "Please fill all required fields.");
      return;
    }

    await addSale({
      product: data.product,
      quantity: parseFloat(data.quantity),
      amount: parseFloat(data.amount),
      market: data.market || "Unknown",
      date: new Date().toISOString(),
    });

    reset(); // clear form
    load(); // refresh list
  };

  return (
    <View style={styles.container}>
      <Text variant="titleLarge" style={styles.title}>
        Sales
      </Text>

      {/* Form */}
      <View style={styles.form}>
        <Controller
          control={control}
          name="product"
          render={({ field: { onChange, value } }) => (
            <Menu
              visible={showProductMenu}
              onDismiss={() => setShowProductMenu(false)}
              anchor={
                <Pressable onPress={() => setShowProductMenu(true)}>
                  <TextInput
                    label="Product"
                    value={value}
                    mode="outlined"
                    editable={false}
                    right={<TextInput.Icon icon="chevron-down" />}
                  />
                </Pressable>
              }
            >
              {products.map((prod) => (
                <Menu.Item
                  key={prod}
                  onPress={() => {
                    onChange(prod);
                    setShowProductMenu(false);
                  }}
                  title={prod}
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
          name="amount"
          render={({ field: { onChange, value } }) => (
            <TextInput
              label="Amount (KES)"
              value={value}
              onChangeText={onChange}
              keyboardType="numeric"
              mode="outlined"
            />
          )}
        />

        <Controller
          control={control}
          name="market"
          render={({ field: { onChange, value } }) => (
            <TextInput
              label="Market (optional)"
              value={value}
              onChangeText={onChange}
              mode="outlined"
            />
          )}
        />

        <Button mode="contained" onPress={handleSubmit(onSubmit)} style={styles.button}>
          Add Sale
        </Button>
      </View>

      {/* List of sales */}
      <FlatList
        data={sales}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Card style={styles.card}>
            <Card.Content>
              <Text>{item.product}</Text>
              <Text>
                Qty: {item.quantity} | Amount: KES {item.amount}
              </Text>
              <Text>Market: {item.market}</Text>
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
