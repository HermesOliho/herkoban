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
     * @type {HTMLDivElement[][]} _cells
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
     * @type {{x: Number, y: Number}} _size The character's position details (X and Y)
     */
    _characterPosition;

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
        this._characterPosition = { x: 0, y: 0 };
        // Init the game
        this._initTheGround();
        this._initMovementHandlers();
    }

    _initTheGround() {
        this._ground.style.gridTemplateColumns = `repeat(${this._size}, 1fr)`;
        this._ground.style.gridTemplateRows = `repeat(${this._size}, 1fr)`;
        for (let i = 0; i < this._size; i++) {
            this._cells.push([]);
            for (let j = 0; j < this._size; j++) {
                const cell = document.createElement("div");
                cell.className = "cell";
                // Place the character at the first position
                if (i === 0 && j === 0) {
                    cell.classList.add("character");
                }
                this._ground.appendChild(cell);
                this._cells[i].push(cell);
            }
        }
    }

    _initMovementHandlers() {
        /**
         *
         * @param {KeyboardEvent} event
         */
        const handleKeyup = (event) => {
            console.log(event.key);
            if (event.key === "ArrowUp") {
                this._moveTheCharacter(
                    this._characterPosition.x - 1,
                    this._characterPosition.y,
                );
            } else if (event.key === "ArrowDown") {
                this._moveTheCharacter(
                    this._characterPosition.x + 1,
                    this._characterPosition.y,
                );
            } else if (event.key === "ArrowLeft") {
                this._moveTheCharacter(
                    this._characterPosition.x,
                    this._characterPosition.y - 1,
                );
            } else if (event.key === "ArrowRight") {
                this._moveTheCharacter(
                    this._characterPosition.x,
                    this._characterPosition.y + 1,
                );
            }
        };
        // Listen direction keys pressing
        document.addEventListener("keyup", handleKeyup);
    }

    /**
     *
     * @param {Number} x
     * @param {Number} y
     */
    _moveTheCharacter(x, y) {
        this._cells[this._characterPosition.x][
            this._characterPosition.y
        ].className = "cell";
        if (x >= 0 && x < this._size) {
            this._characterPosition.x = x;
        }
        if (y >= 0 && y < this._size) {
            this._characterPosition.y = y;
        }
        this._cells[this._characterPosition.x][
            this._characterPosition.y
        ].className = "cell character";
    }
}
