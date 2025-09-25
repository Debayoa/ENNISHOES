document.getElementById("orderForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let name = document.getElementById("name").value;
  let product = document.getElementById("product").value;
  let quantity = document.getElementById("quantity").value;

  // Uncle's WhatsApp number (include country code, e.g. 234 for Nigeria)
  let phoneNumber = "2348122867348";

  let message = `Hello, my name is ${name}. I want to order size ${quantity} of ${product}.`;

  let url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  window.open(url, "_blank");
});

// Note: Ensure that the HTML form has the correct IDs for name, product, quantity, and orderForm.
// Example HTML form structure:
/*
<form id="orderForm">
    <input type="text" id="name" placeholder="Your Name" required>
    <input type="text" id="product" placeholder="Product Name" required>
    <input type="number" id="quantity" placeholder="Quantity" required>
    <button type="submit">Order via WhatsApp</button>
</form>
*/