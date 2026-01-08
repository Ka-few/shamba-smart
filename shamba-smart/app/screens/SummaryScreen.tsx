import React, { useEffect, useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { Card, Divider, Text } from "react-native-paper";
import {
  generateInsights,
  getMonthlyExpenses,
  getMonthlyIncome,
  getMonthlyLabourCost,
  getMonthlyLivestockSummary,
  getMonthlyProfit,
} from "../storage/calculations";
import { loadDB } from "../storage/crud";
import { LocalDB } from "../storage/db";

export default function SummaryScreen() {
  const [db, setDb] = useState<LocalDB | null>(null);
  const [month, setMonth] = useState<number>(new Date().getMonth());
  const [year, setYear] = useState<number>(new Date().getFullYear());

  const [expenses, setExpenses] = useState<number>(0);
  const [labour, setLabour] = useState<number>(0);
  const [income, setIncome] = useState<number>(0);
  const [profit, setProfit] = useState<number>(0);
  const [livestock, setLivestock] = useState<Record<string, any>>({});
  const [insights, setInsights] = useState<string[]>([]);

  useEffect(() => {
    const loadData = async () => {
      const localDb = await loadDB();
      setDb(localDb);

      setExpenses(getMonthlyExpenses(localDb, month, year));
      setLabour(getMonthlyLabourCost(localDb, month, year));
      setIncome(getMonthlyIncome(localDb, month, year));
      setProfit(getMonthlyProfit(localDb, month, year));
      setLivestock(getMonthlyLivestockSummary(localDb, month, year));
      setInsights(generateInsights(localDb, month, year));
    };

    loadData();
  }, [month, year]);

  return (
    <ScrollView style={styles.container}>
      <Text variant="titleLarge" style={styles.title}>
        Monthly Summary
      </Text>

      {/* Financial summary */}
      <Card style={[styles.card, { borderLeftWidth: 4, borderLeftColor: "#FBC02D" }]}>
        <Card.Title title="Finance" titleVariant="titleMedium" left={(props) => <Text {...props}>💰</Text>} />
        <Card.Content>
          <Divider style={{ marginVertical: 4 }} />
          <View style={styles.row}>
            <Text>Expenses:</Text>
            <Text style={{ color: "#D32F2F" }}>KES {expenses}</Text>
          </View>
          <View style={styles.row}>
            <Text>Labour:</Text>
            <Text style={{ color: "#D32F2F" }}>KES {labour}</Text>
          </View>
          <View style={styles.row}>
            <Text>Income:</Text>
            <Text style={{ color: "#2E7D32" }}>KES {income}</Text>
          </View>
          <Divider style={{ marginVertical: 8 }} />
          <View style={[styles.row, styles.profitRow]}>
            <Text style={styles.profitText}>Profit:</Text>
            <Text style={styles.profitAmount}>KES {profit}</Text>
          </View>
        </Card.Content>
      </Card>

      {/* Livestock summary */}
      <Card style={styles.card}>
        <Card.Content>
          <Text variant="titleMedium">Livestock</Text>
          <Divider style={{ marginVertical: 4 }} />
          {Object.keys(livestock).length === 0 && <Text>No livestock data yet.</Text>}
          {Object.entries(livestock).map(([type, data]) => (
            <View key={type} style={{ marginBottom: 8 }}>
              <Text style={{ fontWeight: "bold" }}>{type}</Text>
              <Text>Eggs Collected: {data.eggsCollected}</Text>
              <Text>Birds Lost: {data.birdsLost}</Text>
              <Text>Feed Used: {data.feedUsed} kg</Text>
            </View>
          ))}
        </Card.Content>
      </Card>

      {/* Insights */}
      <Card style={styles.card}>
        <Card.Content>
          <Text variant="titleMedium">Insights</Text>
          <Divider style={{ marginVertical: 4 }} />
          {insights.length === 0 && <Text>No insights yet.</Text>}
          {insights.map((insight, idx) => (
            <Text key={idx}>• {insight}</Text>
          ))}
        </Card.Content>
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#FFFFFF" },
  title: { marginBottom: 16, color: "#2E7D32", fontWeight: "bold" },
  card: { marginBottom: 16, elevation: 2, backgroundColor: "#F1F8E9" },
  row: { flexDirection: "row", justifyContent: "space-between", marginVertical: 2 },
  profitRow: { backgroundColor: "#FBC02D", padding: 8, borderRadius: 4 },
  profitText: { fontWeight: "bold", color: "#1B5E20" },
  profitAmount: { fontWeight: "bold", fontSize: 18, color: "#1B5E20" },
});
