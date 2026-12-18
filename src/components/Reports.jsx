import { useState } from "react";

function Reports() {
    const [customers] = useState(() =>
        JSON.parse(localStorage.getItem("finsarthiCustomers") || "[]")
    );

    const [loans] = useState(() =>
        JSON.parse(localStorage.getItem("finsarthiLoans") || "[]")
    );

    const [repayments] = useState(() =>
        JSON.parse(localStorage.getItem("finsarthiRepayments") || "[]")
    );

    const approvedLoans = loans.filter(loan => loan.status === "Approved");
    const pendingLoans = loans.filter(loan => loan.status === "Pending");
    const rejectedLoans = loans.filter(loan => loan.status === "Rejected");

    const totalApproved = approvedLoans.reduce(
        (sum, loan) => sum + Number(loan.amount), 0
    );

    const totalCollected = repayments.reduce(
        (sum, payment) => sum + Number(payment.amount), 0
    );

    const totalOutstanding = approvedLoans.reduce((sum, loan) => {
        const paidForLoan = repayments
            .filter(payment => payment.loanId === loan.id)
            .reduce(
                (total, payment) => total + Number(payment.amount),
                0
            );

        return sum + Math.max(0, Number(loan.amount) - paidForLoan);
    }, 0);

    const totalApplications = loans.length;

    const reportCards = [
        { title: "Total Customers", value: customers.length, icon: "👥" },
        { title: "Approved Loans", value: approvedLoans.length, icon: "✅" },
        { title: "Pending Applications", value: pendingLoans.length, icon: "⏳" },
        { title: "Rejected Applications", value: rejectedLoans.length, icon: "❌" },
        {
            title: "Total Loans Issued",
            value: `₹${totalApproved.toLocaleString("en-IN")}`,
            icon: "💰"
        },
        {
            title: "Repayments Collected",
            value: `₹${totalCollected.toLocaleString("en-IN")}`,
            icon: "💳"
        },
        {
            title: "Outstanding Principal",
            value: `₹${totalOutstanding.toLocaleString("en-IN")}`,
            icon: "📊"
        },
        { title: "Total Loan Applications", value: totalApplications, icon: "📁" }
    ];

    const statusData = [
        { label: "Approved", count: approvedLoans.length },
        { label: "Pending", count: pendingLoans.length },
        { label: "Rejected", count: rejectedLoans.length }
    ];

    return (
        <div className="dashboard-panel">
            <h2>Reports & Analytics</h2>
            <p>Overview of FinSarthi financial and customer performance.</p>

            <div className="stats-grid">
                {reportCards.map((card, index) => (
                    <div className="stat-card" key={index}>
                        <div className="stat-icon">{card.icon}</div>
                        <h3>{card.title}</h3>
                        <h2>{card.value}</h2>
                    </div>
                ))}
            </div>

            <h3 style={{ marginTop: "30px" }}>Loan Application Analysis</h3>

            <div className="table-scroll">
                <table>
                    <thead>
                    <tr>
                        <th>Loan Status</th>
                        <th>Number of Applications</th>
                        <th>Percentage</th>
                    </tr>
                    </thead>

                    <tbody>
                    {statusData.map(item => (
                        <tr key={item.label}>
                            <td>{item.label}</td>
                            <td>{item.count}</td>
                            <td>
                                {totalApplications > 0
                                    ? ((item.count / totalApplications) * 100).toFixed(1)
                                    : "0.0"}%
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>

            <h3 style={{ marginTop: "30px" }}>Recent Repayments</h3>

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
                    {repayments.slice(-5).reverse().map(payment => (
                        <tr key={payment.id}>
                            <td>{payment.id}</td>
                            <td>{payment.loanId}</td>
                            <td>{payment.customerName}</td>
                            <td>₹{Number(payment.amount).toLocaleString("en-IN")}</td>
                            <td>{payment.date}</td>
                        </tr>
                    ))}

                    {repayments.length === 0 && (
                        <tr>
                            <td colSpan="5">No repayment records available.</td>
                        </tr>
                    )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default Reports;