

// ---------------------------
// Инициализация персонажей
// ---------------------------
const hero = {
    name: "Герой",
    health: 50,
    attack: 8,
    defense: 2,
    potionUsed: false
};

const enemies = [
    { name: "Орк", health: 30, attack: 6, defense: 1 },
    { name: "Гоблин", health: 20, attack: 4, defense: 0 },
    { name: "Скелет", health: 25, attack: 5, defense: 1 }
];

// ---------------------------
// Функции боя
// ---------------------------
function getRandomDamage(base) {
    // Урон от base-2 до base+2
    const damage = base - 2 + Math.floor(Math.random() * 5);
    return damage > 0 ? damage : 1;
}

function attack(attacker, defender) {
    // 10% шанс промаха
    if (Math.random() < 0.1) {
        console.log(`${attacker.name} промахнулся!`);
        return 0;
    }

    let damage = getRandomDamage(attacker.attack);

    // 20% шанс критического удара
    if (Math.random() < 0.2) {
        damage = Math.floor(damage * 1.5);
        console.log("Критический удар!");
    }

    // Учёт защиты
    const finalDamage = damage - defender.defense > 0 ? damage - defender.defense : 0;

    defender.health -= finalDamage;
    if (defender.health < 0) defender.health = 0;

    console.log(`${attacker.name} атакует ${defender.name} и наносит ${finalDamage} урона. (Здоровье ${defender.name}: ${defender.health})`);
    return finalDamage;
}

function renderBattleStatus(hero, enemy) {
    const heroBar = "[" + "|".repeat(hero.health) + ".".repeat(50 - hero.health) + "]";
    const enemyBar = "[" + "|".repeat(enemy.health) + ".".repeat(50 - enemy.health) + "]";
    console.log(`\n=== Состояние боя ===`);
    console.log(`${hero.name}: ${hero.health} ${heroBar}`);
    console.log(`${enemy.name}: ${enemy.health} ${enemyBar}`);
    console.log("====================\n");
}

// ---------------------------
// Основной игровой цикл
// ---------------------------
for (let i = 0; i < enemies.length; i++) {
    const enemy = enemies[i];
    console.log(`На бой выходит ${enemy.name}!`);

    while (hero.health > 0 && enemy.health > 0) {
        renderBattleStatus(hero, enemy);

        // Выбор действия игрока
        let choice = prompt("Ваш ход: 1-Атаковать, 2-Защищаться, 3-Зелье (раз в бой)").trim();

        if (choice === "1") {
            attack(hero, enemy);
        } else if (choice === "2") {
            console.log(`${hero.name} готовится к защите! Следующий урон уменьшен вдвое.`);
            // Герой получает половину урона от следующей атаки
            const originalDefense = hero.defense;
            hero.defense += Math.floor(enemy.attack / 2);
            attack(enemy, hero);
            hero.defense = originalDefense; // возвращаем защиту
            continue; // пропускаем обычную атаку врага
        } else if (choice === "3") {
            if (!hero.potionUsed) {
                hero.health += 15;
                if (hero.health > 50) hero.health = 50;
                hero.potionUsed = true;
                console.log(`${hero.name} выпил зелье и восстановил здоровье. Текущее здоровье: ${hero.health}`);
            } else {
                console.log("Зелье уже использовано!");
            }
        } else {
            console.log("Неверный выбор! Пропускаем ход.");
        }

        // Если враг жив, он атакует
        if (enemy.health > 0) {
            attack(enemy, hero);
        }
    }

    if (hero.health <= 0) {
        console.log(`\nПобедил ${enemy.name}! Герой пал в бою.`);
        break;
    } else {
        console.log(`\n${enemy.name} повержен!`);
        // Восстановление здоровья героя после победы
        hero.health += 10;
        if (hero.health > 50) hero.health = 50;
        console.log(`${hero.name} восстановил 10 здоровья. Текущее здоровье: ${hero.health}`);
    }
}

if (hero.health > 0) {
    console.log("\nПоздравляем! Все враги побеждены. Победил Герой!");
}