import { MongoClient } from "mongodb";

const MONGO_URL =
  process.env.MONGO_URL || "mongodb://localhost:27017/meu-banco";

interface CustomGlobal {
  _mongoClientPromise?: Promise<MongoClient>;
}

declare const global: CustomGlobal;

let client: MongoClient;
let clientPromise: Promise<MongoClient>;

if (process.env.NODE_ENV === "development") {
  // No desenvolvimento, usa uma variável global para preservar a conexão entre recarregamentos
  if (!global._mongoClientPromise) {
    client = new MongoClient(MONGO_URL);
    global._mongoClientPromise = client.connect();
  }
  clientPromise = global._mongoClientPromise;
} else {
  // Em produção, cria uma nova instância segura
  client = new MongoClient(MONGO_URL);
  clientPromise = client.connect();
}

export async function getDB() {
  const connection = await clientPromise;
  return connection.db("db-blogiot");
}
