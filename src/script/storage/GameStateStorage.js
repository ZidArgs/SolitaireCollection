import BufferedIDBProxyStorage from "@emcjs/fe/data/storage/buffered/BufferedIDBProxyStorage.js";

const GameStateStorage = await BufferedIDBProxyStorage.create("games");

export default GameStateStorage;
