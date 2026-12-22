
import { useState } from "react";

function Loans() {
    const [customers] = useState(() =>
        JSON.parse(localStorage.getItem("finsarthiCustomers") || "[]")
    );

    const [loans, setLoans] = useState(() =>
        JSON.parse(localStorage.getItem("finsarthiLoans") || "[]")
    );
    const [searchTerm, setSearchTerm] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [form, setForm] = useState({
        customerId: "",
        amount: "",
        interest: "12",
        duration: "",
        purpose: "Small Business"
    });

    function handleChange(e) {
        setForm({ ...form, [e.target.name]: e.target.value });
    }

    function handleSubmit(e) {
        e.preventDefault();
        if (!form.amount || Number(form.amount) <= 0) {
            alert("Please enter a valid loan amount.");
            return;
        }
        if (
            !form.interest ||
            Number(form.interest) <= 0 ||
            Number(form.interest) > 100
        ) {
            alert("Please enter a valid interest rate between 0 and 100.");
            return;
        }
        if (
            !form.duration ||
            Number(form.duration) <= 0 ||
            Number(form.duration) > 360
        ) {
            alert("Please enter a valid loan duration between 1 and 360 months.");
            return;
        }
        if (customers.length === 0) {
            alert("Please register a customer first.");
            return;
        }

        const newLoan = {
            id: `LN${String(
                Math.max(
                    0,
                    ...loans.map(loan => Number(loan.id.replace("LN", "")) || 0)
                ) + 1
            ).padStart(3, "0")}`,
            ...form,
            amount: Number(form.amount),
            interest: Number(form.interest),
            duration: Number(form.duration),
            status: "Pending"
        };

        const updatedLoans = [...loans, newLoan];

        setLoans(updatedLoans);
        localStorage.setItem("finsarthiLoans", JSON.stringify(updatedLoans));

        setForm({
            customerId: "",
            amount: "",
            interest: "12",
            duration: "",
            purpose: "Small Business"
        });

        alert("Loan application submitted successfully!");
    }


    function getCustomerName(customerId) {
        const customer = customers.find(c => c.id === customerId);
        return customer ? customer.name : "Unknown Customer";
    }
    function handleLoanStatus(loanId, newStatus) {
        const selectedLoan = loans.find(loan => loan.id === loanId);

        if (!selectedLoan) return;

        let approvedAmount = null;
        let adminRemarks = "";

        if (newStatus === "Approved") {

            const enteredAmount = window.prompt(
                "Enter approved loan amount:",
                String(selectedLoan.amount)
            );

            if (enteredAmount === null) return;

            approvedAmount = Number(enteredAmount);

            if (
                !Number.isFinite(approvedAmount) ||
                approvedAmount <= 0 ||
                approvedAmount > selectedLoan.amount
            ) {
                alert("Approved amount must be greater than 0 and cannot exceed the requested amount.");
                return;
            }

            adminRemarks = window.prompt(
                "Enter remarks for the customer:",
                "Loan application approved."
            );

            if (adminRemarks === null) return;

        } else if (newStatus === "Rejected") {

            adminRemarks = window.prompt(
                "Enter reason for rejecting this loan:"
            );

            if (adminRemarks === null) return;
        }

        const confirmAction = window.confirm(
            `Are you sure you want to ${newStatus.toLowerCase()} this loan?`
        );

        if (!confirmAction) return;

        const updatedLoans = loans.map(loan =>
            loan.id === loanId
                ? {
                    ...loan,
                    status: newStatus,
                    approvedAmount,
                    adminRemarks,
                    statusHistory: [
                        ...(loan.statusHistory || []),
                        {
                            status: newStatus,
                            date: new Date().toLocaleString("en-IN"),
                            remarks: adminRemarks || `Loan ${newStatus.toLowerCase()}.`
                        }
                    ]
                }
                : loan
        );

        setLoans(updatedLoans);

        localStorage.setItem(
            "finsarthiLoans",
            JSON.stringify(updatedLoans)
        );

        alert(`Loan ${newStatus.toLowerCase()} successfully!`);
    }

    const filteredLoans = loans.filter((loan) => {
        const customerName = getCustomerName(loan.customerId);

        const matchesSearch =
            loan.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
            customerName.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesStatus =
            statusFilter === "All" || loan.status === statusFilter;

        return matchesSearch && matchesStatus;
    });

    return (
        <div className="dashboard-panel">
            <h2>Loan Management</h2>

            <div className="loan-filters">

                <input
                    type="text"
                    placeholder="Search by Loan ID or customer name..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />

                <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                >
                    <option value="All">All Applications</option>
                    <option value="Pending">Pending</option>
                    <option value="Approved">Approved</option>
                    <option value="Rejected">Rejected</option>
                </select>

            </div>

            <p>Submit and manage customer loan applications.</p>

            <form className="customer-form" onSubmit={handleSubmit}>

                <label>Select Customer</label>
                <select
                    name="customerId"
                    value={form.customerId}
                    onChange={handleChange}
                    required
                >
                    <option value="">Choose Customer</option>
                    {customers.map(customer => (
                        <option key={customer.id} value={customer.id}>
                            {customer.name} ({customer.id})
                        </option>
                    ))}
                </select>

                <label>Loan Amount (₹)</label>
                <input
                    type="number"
                    name="amount"
                    min="1"
                    value={form.amount}
                    onChange={handleChange}
                    required
                />

                <label>Interest Rate (%)</label>
                <input
                    type="number"
                    name="interest"
                    min="0"
                    step="0.1"
                    value={form.interest}
                    onChange={handleChange}
                    required
                />

                <label>Duration (Months)</label>
                <input
                    type="number"
                    name="duration"
                    min="1"
                    value={form.duration}
                    onChange={handleChange}
                    required
                />

                <label>Loan Purpose</label>
                <select
                    name="purpose"
                    value={form.purpose}
                    onChange={handleChange}
                >
                    <option>Small Business</option>
                    <option>Agriculture</option>
                    <option>Education</option>
                    <option>Personal</option>
                    <option>Other</option>
                </select>

                <button type="submit">Submit Loan Application</button>
            </form>

            <h3 style={{ marginTop: "30px" }}>Loan Applications</h3>

            <div className="table-scroll">
                <table>
                    <thead>
                    <tr>
                        <th>Loan ID</th>
                        <th>Customer</th>
                        <th>Application Date</th>
                        <th>Requested Amount</th>
                        <th>Approved Amount</th>
                        <th>Interest</th>
                        <th>Duration</th>
                        <th>Purpose</th>
                        <th>Status</th>
                        <th>Admin Remarks</th>
                        <th>Actions</th>
                    </tr>
                    </thead>

                    <tbody>
                    {filteredLoans.map((loan) => (
                        <tr key={loan.id}>
                            <td>{loan.id}</td>

                            <td>{getCustomerName(loan.customerId)}</td>

                            <td>{loan.applicationDate || "Not available"}</td>

                            <td>
                                ₹{Number(loan.amount).toLocaleString("en-IN")}
                            </td>

                            <td>
                                {loan.approvedAmount != null
                                    ? `₹${Number(loan.approvedAmount).toLocaleString("en-IN")}`
                                    : "Not approved"}
                            </td>

                            <td>{loan.interest}%</td>

                            <td>{loan.duration} months</td>

                            <td>{loan.purpose}</td>

                            <td>{loan.status}</td>

                            <td>{loan.adminRemarks || "No remarks"}</td>

                            <td>
                                {loan.status === "Pending" && (
                                    <>
                                        <button
                                            type="button"
                                            onClick={() => handleLoanStatus(loan.id, "Approved")}
                                        >
                                            Approve
                                        </button>

                                        <button
                                            type="button"
                                            onClick={() => handleLoanStatus(loan.id, "Rejected")}
                                        >
                                            Reject
                                        </button>
                                    </>
                                )}

                                {loan.status !== "Pending" && (
                                    <span>{loan.status}</span>
                                )}
                            </td>
                        </tr>
                    ))}

                    {loans.length === 0 && (
                        <tr>
                            <td colSpan="11">No loan applications yet.</td>
                        </tr>
                    )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default Loans;
