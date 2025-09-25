const express = require("express");
const app = express(); 
const cors = require("cors"); 
const mysql = require("mysql");
app.use(cors());              //implementálása az összes modulnak

const db = mysql.createConnection({ //adatbázis kapcsolat létrehozása
    user: "root",
    host: "127.0.0.1",
    port: 3307,
    database:"fogado"
});

app.get("/", (req, res) => {
    res.send("Fut a backend!");
}) //főoldal

//első lekérdezés a szobak táblából
app.get("/elso", (req, res) => { 
    const sql = "SELECT sznev AS Szoba_név, agy AS Ágyak_száma FROM szobak";
    db.query(sql, (err, results) => {
        if (err) //hiba kezelése
        {
            console.log("Error:", err);
            res.status(500); //error kiírása ha és amennyiben van
        } 
        else 
        {
            res.json(results); //kiiratjuk a lekérdezés eredményét
        }
    });
});

//második lekérdezés a fogado táblából
app.get("/masodik", (req, res) => { 
    const sql = "SELECT COUNT(foglalasok.vendeg) AS vendégek, SUM(DATEDIFF(foglalasok.tav, foglalasok.erk)) AS vendégéjszakák FROM foglalasok INNER JOIN szobak ON foglalasok.szoba = szobak.szazon GROUP BY szobak.sznev ORDER BY vendégéjszakák ASC, vendégek ASC" ; 
    db.query(sql, (err, results) => {
        if (err) //hiba kezelése
        {
            console.log("Error:", err);
            res.status(500); //error kiírása ha és amennyiben van
        } 
        else 
        {
            res.json(results); //kiiratjuk a lekérdezés eredményét
        }
    });
});
//utolsó lekérdezés a fogado táblából
app.get("/utolso", (req, res) => { 
    const sql = "SELECT vendegek.vnev AS nev, DATE_FORMAT(foglalasok.erk, '%Y-%m-%d') AS erkezes, DATE_FORMAT(foglalasok.tav, '%Y-%m-%d') AS tavozas FROM foglalasok INNER JOIN vendegek ON foglalasok.vendeg = vendegek.vsorsz ORDER BY vendegek.vnev ASC" ; 
    db.query(sql, (err, results) => {
        if (err) //hiba kezelése
        {
            console.log("Error:", err);
            res.status(500); //error kiírása ha és amennyiben van
        } 
        else 
        {
            res.json(results); //kiiratjuk a lekérdezés eredményét
        }
    });
});

app.listen(3001, () => {
    console.log("A szerver a 3001es porton fut");
}); //szerver elindítása a 3001-es porton