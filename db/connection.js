import { createConnection } from "mysql2/promise";


async function initDataBase() {
   const db = await createConnection({
        host:"localhost",
        user:"root",
        password:"root"
    })
    await db.query('CREATE DATABASE IF NOT EXISTS cryptoshelter')
    await db.query('use cryptoshelter')
    return db
}

export async function initTables() {
    await db.query("CREATE TABLE IF NOT EXISTS creature(name VARCHAR(50) NOT NULL,type ENUM('Dragon', 'Slime', 'Goblin', 'Phantom') NOT NULL ,status ENUM('Available', 'Quarantine', 'Adopted') NOT NULL , dangerLevel INT NOT NULL)")
    await db.query("CREATE TABLE IF NOT EXISTS adopter(name VARCHAR(50) NOT NULL, experience_level ENUM('Beginner', 'Intermediate', 'Expert') NOT NULL, pass_safety BOOLEAN DEFAULT false)")
    await db.query("CREATE TABLE IF NOT EXISTS adoption()")
    return "ok"
}


async function getConnection(){
    const db = await createConnection({
        host:"localhost",
        user:"root",
        password:"root",
        database:"cryptoshelter"
    })
    // const collection = await db.connect()
    return db
}

export const db = await getConnection()

// console.log(await initDataBase());

console.log(await initTables());


