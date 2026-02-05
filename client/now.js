import { Paynow } from "paynow";
import readline from "readline";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const paynow = new Paynow(
    "23355",
    "7d2eb881-45a3-4589-92c9-396e96db6569"
);

paynow.resultUrl = "https://linus.co.zw/paynow/result";
paynow.returnUrl = "https://linus.co.zw/paynow/return";

console.log("\n=== PAYNOW CLI TEST (ECOCASH) ===\n");

rl.question("EcoCash Number (0777xxxxxx): ", phone => {
    rl.question("Amount (USD): ", amount => {

        const payment = paynow.createPayment(
            "CLI Test",
            "anesuishechiponda@gmail.com"
        );

        payment.add("Test Item", parseFloat(amount));

        console.log("\nSending EcoCash payment request...");

        paynow.sendMobile(payment, phone, "ecocash")
            .then(response => {

                if (!response.success) {
                    console.error("❌ Failed:", response.error);
                    rl.close();
                    return;
                }

                console.log("✅ Payment request sent");
                console.log("Poll URL:", response.pollUrl);

                const poll = setInterval(async () => {
                    const status = await paynow.pollTransaction(response.pollUrl);
                    console.log("Status:", status.status);

                    if (["Paid", "Cancelled", "Failed"].includes(status.status)) {
                        clearInterval(poll);
                        rl.close();
                    }
                }, 5000);
            });
    });
});
