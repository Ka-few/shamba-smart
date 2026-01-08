import React, { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Alert, FlatList, Pressable, StyleSheet, View } from "react-native";
import { Button, Card, Menu, Text, TextInput } from "react-native-paper";
import { addLabour, getLabour } from "../storage/crud";
import { Labour, LabourTask } from "../storage/db";

const tasks: LabourTask[] = ["Planting", "Harvesting", "Feeding", "Cleaning", "Other"];

interface FormData {
  task: LabourTask;
  days: string;
  amount: string;
}

export default function LabourScreen() {
  const [labourRecords, setLabourRecords] = useState<Labour[]>([]);
  const [showTaskMenu, setShowTaskMenu] = useState(false);
  const { control, handleSubmit, reset } = useForm<FormData>({
    defaultValues: { task: "Planting", days: "", amount: "" },
  });

  // Load labour on mount
  const load = async () => {
    const dbLabour = await getLabour();
    setLabourRecords(dbLabour);
  };

  useEffect(() => {
    load();
  }, []);

  // Add labour record
  const onSubmit = async (data: FormData) => {
    if (!data.task || !data.days || !data.amount) {
      Alert.alert("Error", "Please fill all fields.");
      return;
    }

    await addLabour({
      task: data.task,
      days: parseFloat(data.days),
      amount: parseFloat(data.amount),
      date: new Date().toISOString(),
    });

    reset(); // clear form
    load(); // refresh list
  };

  return (
    <View style={styles.container}>
      <Text variant="titleLarge" style={styles.title}>
        Labour
      </Text>

      {/* Form */}
      <View style={styles.form}>
        <Controller
          control={control}
          name="task"
          render={({ field: { onChange, value } }) => (
            <Menu
              visible={showTaskMenu}
              onDismiss={() => setShowTaskMenu(false)}
              anchor={
                <Pressable onPress={() => setShowTaskMenu(true)}>
                  <TextInput
                    label="Task"
                    value={value}
                    mode="outlined"
                    editable={false}
                    right={<TextInput.Icon icon="chevron-down" />}
                  />
                </Pressable>
              }
            >
              {tasks.map((t) => (
                <Menu.Item
                  key={t}
                  onPress={() => {
                    onChange(t);
                    setShowTaskMenu(false);
                  }}
                  title={t}
                />
              ))}
            </Menu>
          )}
        />

        <Controller
          control={control}
          name="days"
          render={({ field: { onChange, value } }) => (
            <TextInput
              label="Days"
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

        <Button mode="contained" onPress={handleSubmit(onSubmit)} style={styles.button}>
          Add Labour
        </Button>
      </View>

      {/* List of labour records */}
      <FlatList
        data={labourRecords}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Card style={styles.card}>
            <Card.Content>
              <Text>{item.task}</Text>
              <Text>Days: {item.days} | Amount: KES {item.amount}</Text>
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
