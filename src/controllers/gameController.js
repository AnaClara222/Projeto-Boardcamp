import gameService from "../services/gameService.js";

async function getGames(req, res) {
  try {
    const games = await gameService.getAllGames();
    res.status(200).send(games);
  } catch (error) {
    console.error(error);
    res.status(500).send("Internal Server Error");
  }
}

async function postGame(req, res) {
  const { name, image, stockTotal, pricePerDay } = req.body;
  try {
    await gameService.addGame(name, image, stockTotal, pricePerDay);
    res.sendStatus(201);
  } catch (error) {
    if (error.type === "conflict") {
      return res.status(409).send(error.message);
    }
    res.status(500).send("Internal Server Error");
  }
}

const gameController = {
  getGames,
  postGame
};

export default gameController;