import rentalRepository from "../repositories/rentalRepository.js";
import customerRepository from "../repositories/customerRepository.js";
import gameRepository from "../repositories/gameRepository.js";

async function getAllRentals() {
  const rentals = await rentalRepository.findAllWithDetails();

  return rentals.map(rental => ({
  id: rental.id,
  customerId: rental.customerId,
  gameId: rental.gameId,
  rentDate: rental.rentDate,
  daysRented: rental.daysRented,
  returnDate: rental.returnDate,
  originalPrice: rental.originalPrice,
  delayFee: rental.delayFee,
  customer: {
    id: rental.customerId,
    name: rental.customerName
  },
  game: {
    id: rental.gameId,
    name: rental.gameName
  }
}));

}

async function addRental(customerId, gameId, daysRented) {
  const customer = await customerRepository.findById(customerId);
  const game = await gameRepository.findById(gameId);

  if (!customer || !game) {
    throw { type: "notFound", message: "Customer or game not found." };
  }

  const openRentals = await rentalRepository.findOpenRentalsByGameId(gameId);
  if (openRentals.length >= game.stockTotal) {
    throw { type: "unprocessable", message: "Game is out of stock." };
  }

  const rentDate = new Date().toISOString().split("T")[0];
  const originalPrice = daysRented * game.pricePerDay;

  await rentalRepository.create(customerId, gameId, rentDate, daysRented, originalPrice);
}

async function returnRental(id) {
  const rental = await rentalRepository.findById(id);
  if (!rental) {
    throw { type: "notFound", message: "Rental not found." };
  }
  if (rental.returnDate) {
    throw { type: "unprocessable", message: "Rental already returned." };
  }

  const rentDate = new Date(rental.rentDate);
  const returnDate = new Date();
  const daysDifference = Math.floor(
    (returnDate.getTime() - rentDate.getTime()) / (1000 * 60 * 60 * 24)
  );
  const daysDelayed = Math.max(0, daysDifference - rental.daysRented);

  const game = await gameRepository.findById(rental.gameId);
  const delayFee = daysDelayed * game.pricePerDay;

  await rentalRepository.updateReturnDateAndFee(
    id,
    returnDate.toISOString().split("T")[0],
    delayFee
  );
}

async function deleteRental(id) {
  const rental = await rentalRepository.findById(id);
  if (!rental) {
    throw { type: "notFound", message: "Rental not found." };
  }
  if (rental.returnDate === null) {
    throw { type: "badRequest", message: "Cannot delete an unreturned rental." };
  }

  await rentalRepository.deleteRental(id);
}

const rentalService = {
  getAllRentals,
  addRental,
  returnRental,
  deleteRental
};

export default rentalService;
