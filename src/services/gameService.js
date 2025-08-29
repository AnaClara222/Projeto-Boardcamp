import gameRepository from "../repositories/gameRepository.js";

async function getAllGames() {
  const games = await gameRepository.findAll();
  return games;
}

async function addGame(name, image, stockTotal, pricePerDay) {
  const existingGame = await gameRepository.findByName(name);
  if (existingGame) {
    throw { type: "conflict", message: "Game already exists" };
  }
  await gameRepository.create(name, image, stockTotal, pricePerDay);
}

const gameService = {
  getAllGames,
  addGame
};

export default gameService;