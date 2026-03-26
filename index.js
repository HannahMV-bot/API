import { Console, error} from "console";
import express from 'express';
import fs from "fs";
import bodyParser from "body-parser";

const app = express();
app.use(bodyParser.json());

const readData = () => {
    try {
        const data = fs.readFileSync("./db.json");
        return JSON.parse(data);
    } catch {
        error;
        console.log("Error");
    }        
};

const writeData = (data) => {
    try {
        fs.writeFileSync("./db.json", JSON.stringify(data));
    } catch (error) {
        console.log("Error");
    }
};

app.get('/', (req, res) => {
    res.send('Bienvenido a mi primera API con Node.js');
});

app.get("/books", (req, res) => {
    const data = readData();
    res.json(data.books);
});

app.get("/books/:id", (req, res) => {
    const data = readData();
    const id = parseInt(req.params.id);
    const book = data.books.find((books) => books.id === id);
    res.json(books);
});

app.post("/books", (req, res) => {
    const data = readData();
    const body = req.body;
    const newBook = {
        id: data.books.length + 1,
        ...body,
    };

    data.books.push(newBook);
    writeData(data);
    res.json(newBook);
});

app.delete("/books/:id", (req, res) => {
    const data = readData();
    const id = parseInt(req.params.id);
    const booksIndex = data.books.findIndex((books) => books.id === id);
    data.books.splice(booksIndex, 1);
    writeData(data);
    res.json({ message: "Book deleted successfully" });
});

app.listen(3000, () => {
    console.log('El servidor está escuchando en el puerto 3000');
});