function calculateMoney() {

    // Get amount from input
    let amount = Number(document.getElementById("amount").value);

    // Get result area
    let result = document.getElementById("result");

    // Clear old results
    result.innerHTML = "";

    // Check amount
    if (amount < 0 || !Number.isInteger(amount)) {
        alert("Please enter a valid whole number!");
        return;
    }

    // Money denominations
    let notes = [100, 50, 20, 10, 5, 1];

    // Calculate money
    for (let note of notes) {

        let count = Math.floor(amount / note);

        for (let i = 0; i < count; i++) {

            result.innerHTML += `
                <div class="money">
                    <div>
                        <small>UNITED STATES</small>
                        <div class="value">$${note}</div>
                        <small>ONE DOLLAR NOTE</small>
                    </div>

                    <div class="portrait">👤</div>

                    <div class="value">$${note}</div>
                </div>
            `;
        }

        amount = amount % note;
    }
}

// Display default amount when page opens
calculateMoney();