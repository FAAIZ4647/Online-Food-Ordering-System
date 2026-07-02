function placeOrder() {

    let name = document.getElementById("name").value;
    let mobile = document.getElementById("mobile").value;
    let address = document.getElementById("address").value;

    if (name == "" || mobile == "" || address == "") {
        alert("Please enter all customer details");
        return;
    }

    let total = 0;

    let summary = "<h2>Order Summary</h2>";
    summary += "Customer: " + name + "<br><br>";

    
    if (document.getElementById("burger").checked) {
        let qty = document.getElementById("burquantity").value;
        let price = qty * 120;
        total = total + price;
        summary += "Burger x" + qty + " = ₹" + price + "<br>";
    }

    
    if (document.getElementById("pizza").checked) {
        let qty = document.getElementById("pizzaquantity").value;
        let price = qty * 250;
        total = total + price;
        summary += "Pizza x" + qty + " = ₹" + price + "<br>";
    }

    
    if (document.getElementById("sandwich").checked) {
        let qty = document.getElementById("sandwichQuantity").value;
        let price = qty * 90;
        total = total + price;
        summary += "Sandwich x" + qty + " = ₹" + price + "<br>";
    }

    
    if (document.getElementById("fries").checked) {
        let qty = document.getElementById("friesQuantity").value;
        let price = qty * 80;
        total = total + price;
        summary += "Fries x" + qty + " = ₹" + price + "<br>";
    }

    
    if (document.getElementById("juice").checked) {
        let qty = document.getElementById("juiceQuantity").value;
        let price = qty * 60;
        total = total + price;
        summary += "Juice x" + qty + " = ₹" + price + "<br>";
    }

    if (total == 0) {
        alert("Please select one item");
        return;
    }

    summary += "<br><b>Grand Total = ₹" + total + "</b>";

    document.getElementById("summary").innerHTML = summary;
    document.getElementById("thankyou").innerHTML = "Thank You for Ordering!";
}