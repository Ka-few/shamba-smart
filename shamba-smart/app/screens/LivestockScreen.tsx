import React, { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Alert, FlatList, Pressable, StyleSheet, View } from "react-native";
import { Button, Card, Menu, Text, TextInput } from "react-native-paper";
import { addLivestockEntry, getLivestock } from "../storage/crud";
import { LivestockEntry, LivestockType } from "../storage/db";

const livestockTypes: LivestockType[] = ["Chicken", "Duck", "Turkey"];

interface FormData {
  type: LivestockType;
  eggsCollected: string;
  birdsLost: string;
  feedUsed: string;
}

export default function LivestockScreen() {
  const [entries, setEntries] = useState<LivestockEntry[]>([]);
  const [showTypeMenu, setShowTypeMenu] = useState(false);
  const { control, handleSubmit, reset } = useForm<FormData>({
    defaultValues: {
      type: "Chicken",
      eggsCollected: "",
      birdsLost: "",
      feedUsed: "",
    },
  });

  // Load entries on mount
  const load = async () => {
    const dbEntries = await getLivestock();
    setEntries(dbEntries);
  };

  useEffect(() => {
    load();
  }, []);

  // Add livestock entry
  const onSubmit = async (data: FormData) => {
    if (!data.type) {
      Alert.alert("Error", "Please select livestock type.");
      return;
    }

    await addLivestockEntry({
      type: data.type,
      eggsCollected: parseInt(data.eggsCollected || "0", 10),
      birdsLost: parseInt(data.birdsLost || "0", 10),
      feedUsed: parseFloat(data.feedUsed || "0"),
      date: new Date().toISOString(),
    });

    reset(); // clear form
    load(); // refresh list
  };

  return (
    <View style={styles.container}>
      <Text variant="titleLarge" style={styles.title}>
        Livestock
      </Text>

      {/* Form */}
      <View style={styles.form}>
        <Controller
          control={control}
          name="type"
          render={({ field: { onChange, value } }) => (
            <Menu
              visible={showTypeMenu}
              onDismiss={() => setShowTypeMenu(false)}
              anchor={
                <Pressable onPress={() => setShowTypeMenu(true)}>
                  <TextInput
                    label="Type"
                    value={value}
                    mode="outlined"
                    editable={false}
                    right={<TextInput.Icon icon="chevron-down" />}
                  />
                </Pressable>
              }
            >
              {livestockTypes.map((t) => (
                <Menu.Item
                  key={t}
                  onPress={() => {
                    onChange(t);
                    setShowTypeMenu(false);
                  }}
                  title={t}
                />
              ))}
            </Menu>
          )}
        />

        <Controller
          control={control}
          name="eggsCollected"
          render={({ field: { onChange, value } }) => (
            <TextInput
              label="Eggs Collected"
              value={value}
              onChangeText={onChange}
              keyboardType="numeric"
              mode="outlined"
            />
          )}
        />

        <Controller
          control={control}
          name="birdsLost"
          render={({ field: { onChange, value } }) => (
            <TextInput
              label="Birds Lost"
              value={value}
              onChangeText={onChange}
              keyboardType="numeric"
              mode="outlined"
            />
          )}
        />

        <Controller
          control={control}
          name="feedUsed"
          render={({ field: { onChange, value } }) => (
            <TextInput
              label="Feed Used (kg)"
              value={value}
              onChangeText={onChange}
              keyboardType="numeric"
              mode="outlined"
            />
          )}
        />

        <Button mode="contained" onPress={handleSubmit(onSubmit)} style={styles.button}>
          Add Entry
        </Button>
      </View>

      {/* List of entries */}
      <FlatList
        data={entries}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Card style={styles.card}>
            <Card.Content>
              <Text>{item.type}</Text>
              <Text>Eggs: {item.eggsCollected} | Lost: {item.birdsLost} | Feed: {item.feedUsed}kg</Text>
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
