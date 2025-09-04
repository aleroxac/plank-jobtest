require("dotenv").config();
const { DataSource } = require("typeorm");
const User = require("./entity/User");

const AppDataSource = new DataSource({
  type: "postgres",
  host: process.env.DB_HOST || "localhost",
  port: parseInt(process.env.DB_PORT || "5432", 10),
  username: process.env.DB_USER || "postgres",
  password: process.env.DB_PASSWORD || "postgres",
  database: process.env.DB_NAME || "appdb",
  entities: [User],
  // Para demo: cria/atualiza tabelas automaticamente
  synchronize: true,
  logging: false
});

module.exports = { AppDataSource };
