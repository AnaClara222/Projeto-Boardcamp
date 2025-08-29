import connection from "../database.js";

async function findByName(name) {
  const result = await connection.query(`SELECT * FROM games WHERE name = $1`, [name]);
  return result.rows[0];
}

async function findAll() {
  const result = await connection.query(`SELECT * FROM games`);
  return result.rows;
}

async function findById(id) {
  const result = await connection.query(`SELECT * FROM games WHERE id = $1`, [id]);
  return result.rows[0];
}

async function create(name, image, stockTotal, pricePerDay) {
  await connection.query(
    `INSERT INTO games (name, image, "stockTotal", "pricePerDay") VALUES ($1, $2, $3, $4)`,
    [name, image, stockTotal, pricePerDay]
  );
}

const gameRepository = {
  findByName,
  findAll,
  findById, 
  create
};

export default gameRepository;
