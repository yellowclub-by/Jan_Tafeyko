let money = 0;
let totalMoney = 0;
let prestige = 0;

let clickPower = 1;
let upgradeCost = 10;

let autoGenerator2 = 0;
let autoGenerator2Cost = 100;

// ===== Элементы =====

const moneyText = document.getElementById("money");
const prestigeText = document.getElementById("prestige");

const upgradeBtn = document.getElementById("upgradeBtn");
const generator2Btn = document.getElementById("generator2Btn");

const prestigeBtn = document.getElementById("prestigeBtn");
const prestigeReward = document.getElementById("prestigeReward");

const skill1 = document.getElementById("skill1");
const skill2 = document.getElementById("skill2");
const skill3 = document.getElementById("skill3");
const skill4 = document.getElementById("skill4");

// ===== Обновление интерфейса =====

function updateUI() {

    moneyText.textContent = Math.floor(money);

    prestigeText.textContent = prestige;

    upgradeBtn.innerHTML = `
        Upgrade
        <span>${upgradeCost}$</span>
    `;

    generator2Btn.innerHTML = `
        Upgrade II
        <span>${autoGenerator2Cost}$</span>
    `;

    prestigeReward.textContent = getPrestigeReward();

}

// ===== Престиж =====

function getPrestigeReward() {
    return Math.floor(Math.sqrt(totalMoney / 1000));
}

function getMultiplier() {
    return 1 + prestige * 0.2;
}

// ===== Доход =====

setInterval(() => {

    const income = (clickPower + autoGenerator2 * 5) * getMultiplier();

    money += income;
    totalMoney += income;

    updateUI();

}, 1000);

// ===== Улучшение =====

upgradeBtn.onclick = () => {

    if (money < upgradeCost) return;

    money -= upgradeCost;

    clickPower++;

    upgradeCost = Math.floor(upgradeCost * 1.7);

    updateUI();

};

// ===== Генератор =====

generator2Btn.onclick = () => {

    if (money < autoGenerator2Cost) return;

    money -= autoGenerator2Cost;

    autoGenerator2++;

    autoGenerator2Cost = Math.floor(autoGenerator2Cost * 1.8);

    updateUI();

};

// ===== Престиж =====

prestigeBtn.onclick = () => {

    const reward = getPrestigeReward();

    if (reward <= 0) return;

    prestige += reward;

    money = 0;
    totalMoney = 0;

    clickPower = 1;
    upgradeCost = 10;

    autoGenerator2 = 0;
    autoGenerator2Cost = 100;

    skill1.disabled = false;
    skill2.disabled = false;
    skill3.disabled = false;
    skill4.disabled = false;

    skill1.classList.remove("unlocked");
    skill2.classList.remove("unlocked");
    skill3.classList.remove("unlocked");
    skill4.classList.remove("unlocked");

    updateUI();

};

// ===== Навыки =====

// +1 к доходу
skill1.onclick = () => {

    if (prestige < 1) return;

    prestige--;

    clickPower += 1;

    skill1.disabled = true;
    skill1.classList.add("unlocked");

    updateUI();

};

// +20% генератор
skill2.onclick = () => {

    if (prestige < 2) return;

    prestige -= 2;

    autoGenerator2 += 1;

    skill2.disabled = true;
    skill2.classList.add("unlocked");

    updateUI();

};

// x2 доход
skill3.onclick = () => {

    if (prestige < 3) return;

    prestige -= 3;

    clickPower *= 2;

    skill3.disabled = true;
    skill3.classList.add("unlocked");

    updateUI();

};

// +50%
skill4.onclick = () => {

    if (prestige < 4) return;

    prestige -= 4;

    clickPower = Math.floor(clickPower * 1.5);

    skill4.disabled = true;
    skill4.classList.add("unlocked");

    updateUI();

};

// ===== Первый запуск =====

updateUI();