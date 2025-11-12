document.addEventListener('DOMContentLoaded', () => {
    const userNameElement = document.getElementById('user-name');
    let userName = localStorage.getItem('gameUserName');

    if (!userName) {
        userName = prompt("Будь ласка, введіть ваше ім'я:", "Гравець");
        if (!userName || userName.trim() === "") {
            userName = "Player";
        }
        localStorage.setItem('gameUserName', userName);
    }
    userNameElement.textContent = userName;

    const fruits = [
        { name: 'apple', img: 'apple.png' },
        { name: 'blueberry', img: 'blueberry.png' },
        { name: 'cherry', img: 'cherry.png' },
        { name: 'lemon', img: 'lemon.png' },
        { name: 'orange', img: 'orange.png' },
        { name: 'strawberry', img: 'strawberry.png' }
    ];

    if (fruits.length < 3) {
        alert("Помилка: Недостатньо фруктів для гри (потрібно мінімум 3 унікальних).");
        return;
    }

    let attemptCounter = 0;
    const maxAttempts = 3;

    const startButton = document.getElementById('play-button');
    const attemptDisplay = document.getElementById('iteration');
    const slotImages = document.querySelectorAll('#game-board img');
    const columns = document.querySelectorAll('#game-board .column');

    const row1 = [slotImages[0], slotImages[3], slotImages[6]];
    const row2 = [slotImages[1], slotImages[4], slotImages[7]];
    const row3 = [slotImages[2], slotImages[5], slotImages[8]];

    attemptDisplay.textContent = `Спроба ${attemptCounter} з ${maxAttempts}`;

    startButton.addEventListener('click', playGame);

    function playGame() {
        if (attemptCounter >= maxAttempts || startButton.disabled) {
            return;
        }

        attemptCounter++;
        attemptDisplay.textContent = `Спроба ${attemptCounter} з ${maxAttempts}`;

        spinSlots();

        if (checkWin()) {
            setTimeout(() => {
                alert(`Вітаємо, ${userName}! Ви виграли!`);
                endGame();
            }, 300);
        } else if (attemptCounter === maxAttempts) {
            setTimeout(() => {
                alert(`На жаль, ${userName}, спроби закінчились. Щасти наступного разу!`);
                endGame();
            }, 300);
        }
    }

    function spinSlots() {
        columns.forEach(column => {
            const columnImages = column.querySelectorAll('img');
            const shuffledFruits = [...fruits].sort(() => 0.5 - Math.random());
            const uniqueFruitsForColumn = shuffledFruits.slice(0, 3);

            columnImages.forEach((img, index) => {
                const fruit = uniqueFruitsForColumn[index];
                
                img.src = fruit.img;
                img.alt = fruit.name;
                img.dataset.fruitName = fruit.name;
            });
        });
    }

    function checkWin() {
        const isRow1Win = checkRow(row1);
        const isRow2Win = checkRow(row2);
        const isRow3Win = checkRow(row3);

        return isRow1Win || isRow2Win || isRow3Win;
    }

    function checkRow(rowElements) {
        const fruit1 = rowElements[0].dataset.fruitName;
        const fruit2 = rowElements[1].dataset.fruitName;
        const fruit3 = rowElements[2].dataset.fruitName;

        if (fruit1 && fruit1 === fruit2 && fruit2 === fruit3) {
            return true;
        }
        return false;
    }
    
    function endGame() {
        startButton.disabled = true;
        startButton.textContent = "Гру завершено";
    }
});