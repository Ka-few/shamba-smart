import AsyncStorage from "@react-native-async-storage/async-storage";
import { EMPTY_DB, LocalDB } from "./db";

const DB_KEY = "shamba_smart_db";

export async function loadDB(): Promise<LocalDB> {
    try {
        const data = await AsyncStorage.getItem(DB_KEY);
        if (data) {
            return JSON.parse(data);
        }
    } catch (error) {
        console.error("Error loading DB:", error);
    }
    return EMPTY_DB;
}

export async function saveDB(db: LocalDB): Promise<void> {
    try {
        await AsyncStorage.setItem(DB_KEY, JSON.stringify(db));
    } catch (error) {
        console.error("Error saving DB:", error);
    }
}
