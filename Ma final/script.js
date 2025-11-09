// Inquiry Shipping Cost
function calculateShipping() {
  let product = document.getElementById("product").value;
  let quantity = document.getElementById("quantity").value;
  let state = document.getElementById("state").value;

  if (quantity < 1) {
    alert("Quantity must be at least 1");
    return;
  }

  let cost = quantity * 6.50;

  document.getElementById("modalOutput").innerHTML =
    `Your inquiry for <b>${quantity}</b> <b>${product}</b> will cost <b>$${cost.toFixed(2)}</b> to ship to ${state}.`;

  let modal = new bootstrap.Modal(document.getElementById("resultsModal"));
  modal.show();
}

// Contact Form Validation
function validateContactForm() {
  let n = document.getElementById("name").value;
  let e = document.getElementById("email").value;
  let m = document.getElementById("message").value;

  if (n == "" || e == "" || m == "") {
    document.getElementById("contactOutput").innerText = "Please fill out all fields.";
    return false;
  }

  document.getElementById("contactOutput").innerText = "Message sent! Expect a reply in 24 hours.";
  return false;
}
