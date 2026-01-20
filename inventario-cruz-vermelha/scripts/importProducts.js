import fs from "fs";
import fetch from "node-fetch";

const API_URL = "http://localhost:1337/api/products";
const TOKEN = "5ba0ecddc060406b6f6193d79d10ea7b3b70ea8afa1624ea87a0f81fc353bc45d32c9e804af96add595820a3b433b9d900219ec3b1a5cdb10541e2848d1ec8ed7974931f641871bcf9bb05c3b510468d9143ba50a67a2378dfebf5a7dd55fd8c4ea70f1d89e801a5fd63003d4ac191979fa09f253750930bb220cc55ee1f763b"; // Gere um em Settings → API Tokens

async function importProducts() {
    const raw = fs.readFileSync("./products.json");
    const list = JSON.parse(raw);

    for (const product of list) {
        console.log("Importando:", product.name);

        const res = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${TOKEN}`
            },
            body: JSON.stringify({ data: product })
        });

        const json = await res.json();
        if (json.error) {
            console.error("Erro:", json.error);
        }
    }

    console.log("Importação concluída!");
}

importProducts();
