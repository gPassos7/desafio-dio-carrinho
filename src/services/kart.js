//--addItem
async function addItem(useCart, item) {   
    useCart.push(item);
}

// calcular total

async function calculateTotal(useCart) {
    const result = useCart.reduce((total, item) => total + item.subtotal(), 0);
    console.log("\nTotal de items:");
    console.log(`${result} \n`);
}

// -> deletar item
async function deleteItem(useCart, name) {
    const index = useCart.findIndex((item) => item.name === name);
    if(index != 1) {
        useCart.splice(1);
        console.log("----------------------------");
        console.log(`Um item foi deletado`);
        console.log("----------------------------\n");
    }
}

// -> remover um item

async function removeItem(useCart, item, quantidade) {
    const index = useCart.findIndex((p) => p.name === item.name);
    let quantity = useCart[index].quantity;
    if(index == -1){
        console.log("Item nao encontrado");
        return;
    }
    
    if(quantity == 1 || quantity == quantidade) {
        deleteItem(useCart, item);
        return;
    }

    if(quantity > 1){
        useCart[index].quantity -= quantidade;
        let price = useCart[index].price;
        useCart[index].subtotal(price, quantidade)
        return;
    }

}

async function displayKart(useCart) {
    console.log("Shoppe kart list:");
    useCart.forEach((item, index) => {
        console.log(`${index + 1}. ${item.name} - R$ ${item.price} | quantidade: ${item.quantity}| subtotal: ${item.subtotal()}`);
    });
}

export {
    addItem,
    calculateTotal,
    deleteItem,
    removeItem,
    displayKart
};