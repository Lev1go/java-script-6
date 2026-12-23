const productPrice = 1200;
const userBalance = 1500;
const isAvailable = true;

if (isAvailable) {
  console.log("Товар є в наявності.");

if (userBalance >= productPrice) {
    console.log("Користувачу вистачаэ грошей")
}   else {
    console.log("Ви ніщета")
}
} else {
    console.log("Товару немаэ в наявності")
}

if (isAvailable && userBalance >= productPrice) {
  console.log("Замовлення успішно оформлено");
} else {
  console.log("Не вдалося оформити замовлення");
}

// 22222222222222222222

const videoDuration = 25;
const userAge = 16;
const hasSubscription = false;

if(userAge < 13) {
    console.log("Доступ заборонено")
}  else {
    console.log("Доступ дозволено")
}

if(videoDuration > 20) {
    console.log("Сподобалось відео додай його в обране")
}

if(hasSubscription) {
    console.log("Відео без реклами")
}   else {
    console.log("Відео з рекламою")
}

// 333333333333333333333

const balance = 5000;
const transferAmount = 1500;
const isCardActive = true;
const isBlocked = false;

if (isBlocked) {
  console.log("Переказ заборонений");
} else if (!isCardActive) {
  console.log("Потрібно активувати картку");
} else if (transferAmount > balance) {
  console.log("Недостатньо коштів");
} else {
  console.log("Переказ успішний");
}


// 4444444444444444444444444

const subscription = "premium";

switch (subscription) {
  case "basic":
    console.log("Базова якість");
    break;
  case "standard":
    console.log("Full HD");
    break;
  case "premium":
    console.log("Ultra HD");
    break;
  case "family":
    console.log("Перегляд для родини");
    break;
  default:
    console.log("Такого тарифу не існує");
}

// 55555555555555555555555555

const orderPrice = 450;
const deliveryDistance = 5;
const isPremiumUser = false;

let deliveryCost = 0;

if(orderPrice >= 500 || isPremiumUser) {
    deliveryCost = 0
}   else if(deliveryDistance < 3) {
    deliveryCost = 40
}   else if(deliveryDistance <= 7) {
    deliveryCost = 70
}   else {
    deliveryCost = 100
}

const totalPrice = orderPrice + deliveryCost;
console.log(totalPrice)


// 666666666666666666666666666

const gamePrice = 800;
const userBalance = 1000;
const isGameOwned = false;
const isGameAvailable = true;

if(isGameOwned) {
    console.log("Гра вже в бібліотеці")
}   else if(!isGameAvailable) {
    console.log("Гра тим часово не доступна")
}   else if(userBalance < gamePrice) {
    console.log("Поповни баланс")
}   else {
    console.log("Дякую за покупку")
}


// 777777777777777777777777777777777

const login = "admin";
const password = "12345";
const isRegistered = true;
const isBanned = false;

if(!isRegistered) {
    console.log("Користувач не зареэстрований")
}   else if(isBanned) {
    console.log("Користувач заблокований")
}   else if(login !== "admin") {
    console.log("Неправильний логін")
}   else if(password !== "12345") {
    console.log("Пароль не правильний")
}   else {
    console.log("Вітаємо")
}

// 8888888888888888888888888888888888888888

const price = 3500;
const rating = 4.8;
const category = "electronics";
const isInStock = true;

if (price <= 5000 && rating >= 4.5 && category === "electronics" && isInStock) {
  console.log("Товар відповідає вашим фільтрам");
} else {
  console.log("Товар не підходить за обраними параметрами");
}
