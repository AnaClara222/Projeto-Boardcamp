import connection from "../database.js";

async function findAll() {
  const result = await connection.query("SELECT * FROM customers");
  return result.rows;
}

async function findById(id) {
  const result = await connection.query("SELECT * FROM customers WHERE id = $1", [id]);
  return result.rows[0];
}

async function findByCpf(cpf) {
  const result = await connection.query("SELECT * FROM customers WHERE cpf = $1", [cpf]);
  return result.rows[0];
}

async function create(name, phone, cpf) {
  await connection.query(
    `INSERT INTO customers (name, phone, cpf) VALUES ($1, $2, $3)`,
    [name, phone, cpf]
  );
}

const customerRepository = {
  findAll,
  findById,
  findByCpf,
  create
};

export default customerRepository;