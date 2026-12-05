let cart = [];
let total = 0;
document.querySelectorAll(".add").forEach(button => {
    button.onclick = () => {
        let name = button.dataset.name;
        let price = Number(button.dataset.price);
        cart.push({name, price});
        total += price;
        document.getElementById("count").textContent = cart.length;
        document.getElementById("total").textContent =
        total.toLocaleString("en-us");
        let li = document.createElement("li");
        li.textContent = name + " - " +
        price.toLocaleString("en-us") + " تومان";
        document.getElementById("cart-items").appendChild(li);
    };
});