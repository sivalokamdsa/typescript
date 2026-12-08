type Pizza = {
  id: number;
  name: string;
  price: number;
};

type Order = {
  id: number;
  pizza: Pizza;
  status: "ordered" | "completed";
};

let cashInRegister = 100;
let nextOrderId = 1;
let nextPizzaId = 1;

const menu: Pizza[] = [
  { id: nextPizzaId++, name: "Margherita", price: 8 },
  { id: nextPizzaId++, name: "Pepperoni", price: 10 },
  { id: nextPizzaId++, name: "Hawaiin", price: 10 },
  { id: nextPizzaId++, name: "Veggie", price: 9 },
];

const orderQueue: Order[] = [];

const addNewPizza = (pizza: Omit<Pizza, "id">): Pizza => {
  const newPizza: Pizza = { id: nextPizzaId++, ...pizza };
  menu.push(newPizza);
  return newPizza;
};

const placeOrder = (pizzaName: string): Order => {
  const pizzaObj = menu.find((pizza) => pizza.name === pizzaName);

  if (!pizzaObj) {
    throw new Error(`Pizza not found: ${pizzaName}`);
  }
  cashInRegister += pizzaObj.price;
  const order: Order = {
    id: nextOrderId++,
    pizza: pizzaObj,
    status: "ordered",
  };
  orderQueue.push(order);

  return order;
};

const completeOrder = (orderId: number): Order => {
  const currentOrder = orderQueue.find((order) => order.id === orderId);

  if (!currentOrder) {
    throw new Error(`Order not found: ${orderId}`);
  }
  currentOrder.status = "completed";
  return currentOrder;
};

addNewPizza({ name: "test", price: 20 });
console.log(menu);

const myOrder = placeOrder("Pepperoni");
console.log(myOrder);
console.log("cashInRegister " + cashInRegister);

const myCompletedOrder = completeOrder(1);
console.log(myCompletedOrder);

export const getPizzaDetails = (
  identifier: string | number,
): Pizza | undefined => {
  if (typeof identifier === "string") {
    return menu.find((pizza) => pizza.name === identifier);
  } else if (typeof identifier === "number") {
    return menu.find((pizza) => pizza.id === identifier);
  } else {
    throw new TypeError(
      "The parameter `identifier` either be of string or number",
    );
  }
};

getPizzaDetails("Margherita");
getPizzaDetails(2);

function addToArray<T>(array: T[], item: T): T[] {
  array.push(item);
  return array;
}

addToArray<Pizza>(menu, {
  id: nextPizzaId++,
  name: "adding from generic array",
  price: 20,
});
addToArray<Order>(orderQueue, {
  id: nextOrderId++,
  pizza: menu[2],
  status: "completed",
});

console.log("Menu++++++++++++++++++++++++++++++++++++++++");
console.log(menu);

console.log("orderQueue++++++++++++++++++++++++++++++++++++++++");

console.log(orderQueue);
