import { db } from "./connection.js";

export async function createCreature(name, type, status, dangerLevel) {
    const result = await db.execute()
}