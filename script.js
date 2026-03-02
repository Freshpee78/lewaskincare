let total = 0;
let cartItems = [];

function addToCart(productName, price) {
    cartItems.push({ productName, price });
    total += price;
    displayCart();
}

function displayCart() {
    const cartList = document.getElementById("cartItems");
    const totalDisplay = document.getElementById("total");

    cartList.innerHTML = "";

    cartItems.forEach(item => {
        const li = document.createElement("li");
        li.textContent = item.productName + " - ₦" + item.price;
        cartList.appendChild(li);
    });

    totalDisplay.textContent = total;
}

document.getElementById("checkoutForm").addEventListener("submit", function(e) {
    e.preventDefault();

    if (cartItems.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const name = this.elements[0].value;
    const phone = this.elements[1].value;
    const address = this.elements[2].value;

    let message = `Hello Lewa Skincare,

I want to place an order:

`;

    cartItems.forEach(item => {
        message += `- ${item.productName} (₦${item.price})
`;
    });

    message += `
Total: ₦${total}

Customer Details:
Name: ${name}
Phone: ${phone}
Address: ${address}
`;

    // 🔴 PUT NUMBER WITHOUT + AND WITHOUT 0
    const whatsappNumber = "2348148964143";

    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    window.location.href = whatsappURL;
});