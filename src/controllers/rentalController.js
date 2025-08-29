import rentalService from "../services/rentalService.js";

async function getRentals(req, res) {
  try {
    const rentals = await rentalService.getAllRentals();
    res.status(200).send(rentals);
  } catch (error) {
    res.status(500).send("Internal Server Error");
  }
}

async function postRental(req, res) {
  const { customerId, gameId, daysRented } = req.body;
  try {
    await rentalService.addRental(customerId, gameId, daysRented);
    res.sendStatus(201);
  } catch (error) {
    if (error.type === "notFound") {
      return res.status(404).send(error.message);
    }
    if (error.type === "unprocessable") {
      return res.status(422).send(error.message);
    }
    res.status(500).send("Internal Server Error");
  }
}

async function returnRental(req, res) {
  const { id } = req.params;
  try {
    await rentalService.returnRental(id);
    res.sendStatus(200);
  } catch (error) {
    if (error.type === "notFound") {
      return res.status(404).send(error.message);
    }
    if (error.type === "unprocessable") {
      return res.status(422).send(error.message);
    }
    res.status(500).send("Internal Server Error");
  }
}

async function deleteRental(req, res) {
  const { id } = req.params;
  try {
    await rentalService.deleteRental(id);
    res.status(200).send("Rental deleted successfully!");
  } catch (error) {
    if (error.type === "notFound") {
      return res.status(404).send(error.message);
    }
    if (error.type === "badRequest") {
      return res.status(400).send(error.message);
    }
    res.status(500).send("Internal Server Error");
  }
}

const rentalController = {
  getRentals,
  postRental,
  returnRental,
  deleteRental
};

export default rentalController;
