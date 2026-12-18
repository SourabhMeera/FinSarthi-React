import { useState } from "react";

function EMICalculator() {
    const [amount, setAmount] = useState("");
    const [interest, setInterest] = useState("12");
    const [duration, setDuration] = useState("");
    const [result, setResult] = useState(null);

    function calculateEMI(e) {
        e.preventDefault();

        const P = Number(amount);
        const annualRate = Number(interest);
        const months = Number(duration);

        if (P <= 0 || annualRate <= 0 || annualRate > 100 ||
            months <= 0 || months > 360) {
            alert("Please enter valid loan details.");
            return;
        }

        const R = annualRate / 12 / 100;

        const emi =
            (P * R * Math.pow(1 + R, months)) /
            (Math.pow(1 + R, months) - 1);

        const totalPayment = emi * months;
        const totalInterest = totalPayment - P;

        setResult({
            emi: emi.toFixed(2),
            totalPayment: totalPayment.toFixed(2),
            totalInterest: totalInterest.toFixed(2)
        });
    }

    return (
        <div className="dashboard-panel">
            <h2>EMI Calculator</h2>
            <p>Calculate monthly loan installments and interest.</p>

            <form className="customer-form" onSubmit={calculateEMI}>
                <label>Loan Amount (₹)</label>
                <input
                    type="number"
                    min="1"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    required
                />

                <label>Annual Interest Rate (%)</label>
                <input
                    type="number"
                    min="0.1"
                    max="100"
                    step="0.1"
                    value={interest}
                    onChange={(e) => setInterest(e.target.value)}
                    required
                />

                <label>Duration (Months)</label>
                <input
                    type="number"
                    min="1"
                    max="360"
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    required
                />

                <button type="submit">Calculate EMI</button>
            </form>

            {result && (
                <div className="emi-result">
                    <h3>EMI Calculation Results</h3>
                    <p>Monthly EMI: ₹{Number(result.emi).toLocaleString("en-IN")}</p>
                    <p>Total Interest: ₹{Number(result.totalInterest).toLocaleString("en-IN")}</p>
                    <p>Total Repayment: ₹{Number(result.totalPayment).toLocaleString("en-IN")}</p>
                </div>
            )}
        </div>
    );
}

export default EMICalculator;