function addItem() {
    let itemName = document.getElementById("itemName").value;
    let itemQty = document.getElementById("itemQty").value;

    if (itemName === "" || itemQty === "") {
        alert("Please enter item details!");
        return;
    }

    let li = document.createElement("li");
    li.textContent = `${itemName} - Quantity: ${itemQty}`;

    document.getElementById("itemList").appendChild(li);

    document.getElementById("itemName").value = "";
    document.getElementById("itemQty").value = "";
}