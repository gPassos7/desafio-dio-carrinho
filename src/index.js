import * as cartService from "./services/kart.js"
import createItem from "./services/item.js"

const MyCart = [];
const MyWhitlist = [];

console.log("----------------------------");
console.log("Welcome to your shoppe cart");
console.log("----------------------------\n");

const item = await createItem("Hotwhell ferrari", 20.99, 3);
const item2 = await createItem("Hotwhell lamborguine", 20.99, 3);

await cartService.addItem(MyCart, item);
await cartService.addItem(MyCart, item2);

await cartService.removeItem(MyCart, item2, 3);

await cartService.displayKart(MyCart);

await cartService.calculateTotal(MyCart);
