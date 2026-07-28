export default class Sokkoban {
    /**
     * @type {HTMLDivElement} _toolbar
     */
    _toolbar;
    /**
     * @type {HTMLDivElement} _groundContainer
     */
    _groundContainer;
    /**
     * @type {HTMLDivElement} _ground
     */
    _ground;
    /**
     * @type {HTMLDivElement[]} _cells
     */
    _cells;
    /**
     * @type {HTMLDivElement} _statusbar
     */
    _statusbar;
    /**
     * @type {Number} _size
     */
    _size;

    /**
     *
     * @param {HTMLDivElement} toolbar
     * @param {HTMLDivElement} container
     * @param {HTMLDivElement} statusbar
     * @param {Number} size
     */
    constructor(toolbar, container, statusbar, size) {
        // Check given values
        if (!toolbar || !container || !statusbar) {
            throw new Error(
                "The game is initiated with the toolbar, the ground container containing an div element with 'ground' ID and a status bar. You need to give all these elements",
            );
        }
        if (isNaN(size) || size <= 0 || size > 10) {
            throw new Error(
                "The size of the game must be an integer between 1 and 10",
            );
        }
        // Initiate game properties
        this._toolbar = toolbar;
        this._groundContainer = container;
        this._ground = this._groundContainer.querySelector("#ground");
        this._cells = [];
        this._statusbar = statusbar;
        this._size = parseInt(Number(size));
        // Init the game
        this._initTheGround();
    }

    _initTheGround() {
        this._ground.style.gridTemplateColumns = `repeat(${this._size}, 1fr)`;
        this._ground.style.gridTemplateRows = `repeat(${this._size}, 1fr)`;
        for (let i = 0; i <= this._size ** 2; i++) {
            const cell = document.createElement("div");
            cell.className = "cell";
            this._ground.appendChild(cell);
            this._cells.push(cell);
        }
    }
}
