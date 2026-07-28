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
     * @type {?HTMLDivElement} _statusbar
     */
    _tactileCommandsContainer;
    /**
     * @type {Number} _size
     */
    _size;
    /**
     * @type {{x: Number, y: Number}} _size The character's position details (X and Y)
     */
    _characterPosition;
    // Stats
    /**
     * @type {Number}
     */
    _hp;
    /**
     * @type {Number}
     */
    _strength;
    /**
     * @type {Number}
     */
    _foundObjects;
    // Stats indicators
    /**
     * @type {?HTMLSpanElement}
     */
    _hpIndicator;
    /**
     * @type {?HTMLSpanElement}
     */
    _strengthIndicator;
    /**
     * @type {?HTMLSpanElement}
     */
    _foundObjectsIndicator;

    // Ground interval and timeout
    /**
     * @type {?Number}
     */
    _groundInterval = null;
    /**
     * @type {?Number}
     */
    _groundTimeout = null;

    // Walls
    /**
     * @type {{x: Number, y: Number}[]}
     */
    _walls = [];
    // Boxes
    /**
     * @type {{x: Number, y: Number}[]}
     */
    _boxes = [];
    // New ground command
    /**
     * @type {?HTMLButtonElement}
     */
    _newGroundCommand;

    /**
     *
     * @param {HTMLDivElement} toolbar
     * @param {HTMLDivElement} container
     * @param {HTMLDivElement} statusbar
     * @param {Number} size
     * @param {{tactileCommandsContainer: HTMLDivElement, newGroundCommand: HTMLButtonElement}|null} [options=null]
     */
    constructor(toolbar, container, statusbar, size, options = null) {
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
        if (options) {
            if (options.tactileCommandsContainer) {
                this._tactileCommandsContainer =
                    options.tactileCommandsContainer;
            }
            if (options.newGroundCommand) {
                this._newGroundCommand = options.newGroundCommand;
            }
        }
        // Init the game
        this._initTheGround();
        this._initStats();
        this._initMovementHandlers();
    }

    _initTheGround() {
        console.log("Ground init");
        this._boxes = [];
        this._walls = [];
        this._cells = [];
        this._characterPosition = { x: 0, y: 0 };
        this._ground.innerHTML = "";
        this._ground.style.gridTemplateColumns = `repeat(${this._size}, 1fr)`;
        this._ground.style.gridTemplateRows = `repeat(${this._size}, 1fr)`;
        for (let i = 0; i < this._size; i++) {
            this._cells.push([]);
            let insertedWalls = 0;
            for (let j = 0; j < this._size; j++) {
                const cell = document.createElement("div");
                cell.className = "cell";
                // Place the character at the first position
                if (i === 0 && j === 0) {
                    cell.classList.add("character");
                } else if (
                    insertedWalls < 2 &&
                    parseInt(Math.random() * 10) % 4 == 0
                ) {
                    cell.classList.add("wall");
                    this._walls.push({ x: i, y: j });
                    insertedWalls++;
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
            switch (event.key) {
                case "ArrowUp":
                    this._moveTheCharacter(
                        this._characterPosition.x - 1,
                        this._characterPosition.y,
                    );
                    break;
                case "ArrowDown":
                    this._moveTheCharacter(
                        this._characterPosition.x + 1,
                        this._characterPosition.y,
                    );
                    break;
                case "ArrowLeft":
                    this._moveTheCharacter(
                        this._characterPosition.x,
                        this._characterPosition.y - 1,
                    );
                    break;
                case "ArrowRight":
                    this._moveTheCharacter(
                        this._characterPosition.x,
                        this._characterPosition.y + 1,
                    );
                    break;
            }
        };
        /**
         *
         * @param {PointerEvent} event
         */
        const handleTactileMoveBtnClick = (event) => {
            switch (event.target.dataset.direction) {
                case "up":
                    this._moveTheCharacter(
                        this._characterPosition.x - 1,
                        this._characterPosition.y,
                    );
                    break;
                case "down":
                    this._moveTheCharacter(
                        this._characterPosition.x + 1,
                        this._characterPosition.y,
                    );
                    break;
                case "left":
                    this._moveTheCharacter(
                        this._characterPosition.x,
                        this._characterPosition.y - 1,
                    );
                    break;
                case "right":
                    this._moveTheCharacter(
                        this._characterPosition.x,
                        this._characterPosition.y + 1,
                    );
                    break;
            }
        };
        // Listen direction keys pressing
        document.addEventListener("keyup", handleKeyup);
        // Listen tactile movements commands pressing
        if (this._tactileCommandsContainer) {
            this._tactileCommandsContainer
                .querySelectorAll(".move")
                .forEach((moveBtn) => {
                    moveBtn.addEventListener(
                        "click",
                        handleTactileMoveBtnClick,
                    );
                });
        }
        // Handle new ground command
        if (this._newGroundCommand) {
            this._newGroundCommand.addEventListener("click", () => {
                this._initTheGround();
            });
        }
    }

    _initStats() {
        this._hp = 100;
        this._strength = 30;
        this._foundObjects = 0;
        this._hpIndicator = document.getElementById("hp");
        this._strengthIndicator = document.getElementById("strength");
        this._foundObjectsIndicator = document.getElementById("foundObjects");
        this._refreshStats();
    }

    _refreshStats() {
        const formatter = Intl.NumberFormat("fr");
        if (this._hpIndicator) {
            this._hpIndicator.innerText =
                this._hp < 100 ? `0${this._hp}` : this._hp;
        }
        if (this._strengthIndicator) {
            this._strengthIndicator.innerText = this._strength;
        }
        if (this._foundObjectsIndicator) {
            this._foundObjectsIndicator.innerText = this._foundObjects;
        }
    }

    /**
     *
     * @param {Number} x
     * @param {Number} y
     */
    _moveTheCharacter(x, y) {
        let previousPosition = { x: 0, y: 0 };
        Object.assign(previousPosition, this._characterPosition);
        if (this._hp < 1) {
            return;
        }
        this._cells[this._characterPosition.x][
            this._characterPosition.y
        ].className = "cell";
        if (x >= 0 && x < this._size) {
            this._characterPosition.x = x;
        } else {
            this._handleCollusion();
        }
        if (y >= 0 && y < this._size) {
            this._characterPosition.y = y;
        } else {
            this._handleCollusion();
        }
        if (this._isAWallAtPosition(this._characterPosition)) {
            this._characterPosition = previousPosition;
            this._handleCollusion();
        }

        this._cells[this._characterPosition.x][
            this._characterPosition.y
        ].className = "cell character";

        if (this._hp < 1) {
            this._cells.forEach((row) => {
                row.forEach((cell) => {
                    cell.classList.add("locked");
                });
            });
        }
    }

    /**
     *
     * @param {Number} hp
     */
    _handleCollusion(hp = 10) {
        // Reduce HP because there's a collusion
        this._hp -= 10;
        this._refreshStats();
        // Clear existing ground interval and time out
        if (this._groundInterval) {
            clearInterval(this._groundInterval);
        }
        if (this._groundTimeout) {
            clearInterval(this._groundTimeout);
        }
        // Create a bling animation on the ground's border
        this._groundInterval = setInterval(() => {
            this._ground.classList.toggle("red");
        }, 100);
        this._groundTimeout = setTimeout(() => {
            if (this._groundInterval) {
                clearInterval(this._groundInterval);
            }
            this._ground.classList.remove("red");
            if (this._groundTimeout) {
                clearTimeout(this._groundTimeout);
            }
        }, 500);
    }

    /**
     *
     * @param {{x: number, y: number}} position
     */
    _isAWallAtPosition(position) {
        for (const wall of this._walls) {
            if (wall.x === position.x && wall.y === position.y) {
                return true;
            }
        }
        return false;
    }
}
