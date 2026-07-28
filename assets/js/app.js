import Sokkoban from "./sokkoban.js";

document.addEventListener("DOMContentLoaded", function () {
    // Sélectionner les éléments
    const toolbar = document.getElementById("toolbar");
    const container = document.getElementById("container");
    const statusbar = document.getElementById("statusbar");
    const tactileCommandsContainer = document.getElementById("tactileCommands");
    const refreshGround = document.getElementById("newGround");
    // Init the game
    const game = new Sokkoban(toolbar, container, statusbar, 8, {
        tactileCommandsContainer: tactileCommandsContainer,
        newGroundCommand: refreshGround,
    });
});
