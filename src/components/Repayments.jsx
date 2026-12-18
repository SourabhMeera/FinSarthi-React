import { useState } from "react";

function Repayments() {
    const [loans] = useState(() =>
        JSON.parse(localStorage.getItem("finsarthiLoans") || "[]")
    );

    const [repayments, setRepayments] = useState(() =>
        JSON.parse(localStorage.getItem("finsarthiRepayments") || "[]")
    );

    const [loanId, setLoanId] = useState("");
    const [paymentAmount, setPaymentAmount] = useState("");

    function getCustomerName(customerId) {
        const customers = JSON.parse(
            localStorage.getItem("finsarthiCustomers") || "[]"
        );

        const customer = customers.find(c => c.id === customerId);
        return customer ? customer.name : "Unknown Customer";
    }

    function calculateEMI(loan) {
        const P = Number(loan.amount);
        const R = Number(loan.interest) / 12 / 100;
        const N = Number(loan.duration);

        return (P * R * Math.pow(1 + R, N)) /
            (Math.pow(1 + R, N) - 1);
    }

    function getPaidAmount(id) {
        return repayments
            .filter(payment => payment.loanId === id)
            .reduce((total, payment) => total + payment.amount, 0);
    }

    function getOutstanding(loan) {
        return Math.max(0, Number(loan.amount) - getPaidAmount(loan.id));
    }

    function handleSubmit(e) {
        e.preventDefault();

        const selectedLoan = loans.find(loan => loan.id === loanId);

        if (!selectedLoan) {
            alert("Please select a valid loan.");
            return;
        }

        const amount = Number(paymentAmount);
        const outstanding = getOutstanding(selectedLoan);

        if (amount <= 0 || amount > outstanding) {
            alert("Enter a payment amount greater than zero and not exceeding the outstanding principal.");
            return;
        }

        const newPayment = {
            id: `PAY${Date.now()}`,
            loanId: selectedLoan.id,
            customerName: getCustomerName(selectedLoan.customerId),
            amount,
            date: new Date().toLocaleDateString("en-IN")
        };

        const updated = [...repayments, newPayment];

        setRepayments(updated);
        localStorage.setItem("finsarthiRepayments", JSON.stringify(updated));

        setPaymentAmount("");
        setLoanId("");

        alert("Repayment recorded successfully!");
    }

    const approvedLoans = loans.filter(loan => loan.status === "Approved");

    return (
        <div className="dashboard-panel">
            <h2>Repayment Management</h2>
            <p>Record and track customer loan repayments.</p>

            <form className="customer-form" onSubmit={handleSubmit}>
                <label>Select Approved Loan</label>

                <select
                    value={loanId}
                    onChange={(e) => setLoanId(e.target.value)}
                    required
                >
                    <option value="">Choose Loan</option>

                    {approvedLoans.map(loan => (
                        <option key={loan.id} value={loan.id}>
                            {loan.id} - {getCustomerName(loan.customerId)}
                        </option>
                    ))}
                </select>

                <label>Payment Amount (₹)</label>

                <input
                    type="number"
                    min="1"
                    value={paymentAmount}
                    onChange={(e) => setPaymentAmount(e.target.value)}
                    required
                />

                <button type="submit">Record Payment</button>
            </form>

            <h3 style={{ marginTop: "30px" }}>Approved Loans Overview</h3>

            <div className="table-scroll">
                <table>
                    <thead>
                    <tr>
                        <th>Loan ID</th>
                        <th>Customer</th>
                        <th>Monthly EMI</th>
                        <th>Paid Amount</th>
                        <th>Outstanding Principal</th>
                    </tr>
                    </thead>

                    <tbody>
                    {approvedLoans.map(loan => (
                        <tr key={loan.id}>
                            <td>{loan.id}</td>
                            <td>{getCustomerName(loan.customerId)}</td>
                            <td>₹{calculateEMI(loan).toFixed(2)}</td>
                            <td>₹{getPaidAmount(loan.id).toFixed(2)}</td>
                            <td>₹{getOutstanding(loan).toFixed(2)}</td>
                        </tr>
                    ))}

                    {approvedLoans.length === 0 && (
                        <tr>
                            <td colSpan="5">No approved loans available.</td>
                        </tr>
                    )}
                    </tbody>
                </table>
            </div>

            <h3 style={{ marginTop: "30px" }}>Repayment History</h3>

            <div className="table-scroll">
                <table>
                    <thead>
                    <tr>
                        <th>Payment ID</th>
                        <th>Loan ID</th>
                        <th>Customer</th>
                        <th>Amount</th>
                        <th>Date</th>
                    </tr>
                    </thead>

                    <tbody>
                    {repayments.map(payment => (
                        <tr key={payment.id}>
                            <td>{payment.id}</td>
                            <td>{payment.loanId}</td>
                            <td>{payment.customerName}</td>
                            <td>₹{payment.amount.toLocaleString("en-IN")}</td>
                            <td>{payment.date}</td>
                        </tr>
                    ))}

                    {repayments.length === 0 && (
                        <tr>
                            <td colSpan="5">No repayments recorded yet.</td>
                        </tr>
                    )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default Repayments;