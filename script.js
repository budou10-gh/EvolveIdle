let coins = 0;
let coinsPerSec = 0;
let coinUpgradeCost = 10;
const coinButton = document.querySelector('#coinButton');
const upgradeCoinButton = document.querySelector('#upgradeCoinButton');
const coinCount_elem = document.querySelector('#coinCount');
const coinPerSec_elem = document.querySelector('#coinPerSec');
let workLevel = 0;
let byokyu = 0;
let workButton = document.querySelector('#workButton');
let byokyu_elem = document.querySelector('#byokyu');
let workLevel_elem = document.querySelector('#workLevel');
let shinrai = 1;
let shinrai_elem = document.querySelector('#shinrai');
let workCost = 10;

// コイン処理
function updateCoinDisplay() {
    coinCount_elem.textContent = Math.floor(coins);
}

coinButton.addEventListener('click', () => {
    coins++;
    updateCoinDisplay();
});

upgradeCoinButton.addEventListener('click', () => {
    if (coins >= coinUpgradeCost) {
        coins -= coinUpgradeCost;
        coinsPerSec++;
        coinUpgradeCost = Math.floor(coinUpgradeCost * 1.5);
        updateCoinDisplay();
        coinPerSec_elem.textContent = coinsPerSec;
        upgradeCoinButton.value = `アップグレード (${coinUpgradeCost} コイン)`;
    } else {
        alert('アップグレードに必要なリソースが足りません');
    }
});

setInterval(() => {
    coins += coinsPerSec / 10;
    updateCoinDisplay();
}, 100);

// 信頼度処理

// 労働処理