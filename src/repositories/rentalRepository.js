import connection from "../database.js";

async function findAll() {
  const result = await connection.query(`SELECT * FROM rentals`);
  return result.rows;
}

async function findAllWithDetails() {
  const result = await connection.query(`
    SELECT rentals.*,
       customers.id AS "customerId", customers.name AS "customerName",
       games.id AS "gameId", games.name AS "gameName"
    FROM rentals
    JOIN customers ON rentals."customerId" = customers.id
    JOIN games ON rentals."gameId" = games.id
  `);
  return result.rows;
}

async function findById(id) {
  const result = await connection.query(`SELECT * FROM rentals WHERE id = $1`, [id]);
  return result.rows[0];
}

async function findOpenRentalsByGameId(gameId) {
  const result = await connection.query(
    `SELECT * FROM rentals WHERE "gameId" = $1 AND "returnDate" IS NULL`,
    [gameId]
  );
  return result.rows;
}

async function create(customerId, gameId, rentDate, daysRented, originalPrice) {
  await connection.query(
    `INSERT INTO rentals ("customerId", "gameId", "rentDate", "daysRented", "returnDate", "originalPrice", "delayFee")
     VALUES ($1, $2, $3, $4, NULL, $5, NULL)`,
    [customerId, gameId, rentDate, daysRented, originalPrice]
  );
}

async function updateReturnDateAndFee(id, returnDate, delayFee) {
  await connection.query(
    `UPDATE rentals SET "returnDate" = $1, "delayFee" = $2 WHERE id = $3`,
    [returnDate, delayFee, id]
  );
}

async function deleteRental(id) {
  await connection.query(`DELETE FROM rentals WHERE id = $1`, [id]);
}

const rentalRepository = {
  findAll,
  findAllWithDetails,
  findById,
  findOpenRentalsByGameId,
  create,
  updateReturnDateAndFee,
  deleteRental
};

export default rentalRepository;
