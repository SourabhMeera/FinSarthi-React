
import { useState } from "react";

function CustomerDashboard({ customer: initialCustomer, onLogout }) {
    const [customer, setCustomer] = useState(initialCustomer);
    const [activePage, setActivePage] = useState("Overview");
    const [selectedLoan, setSelectedLoan] = useState(null);
    const [isEditing, setIsEditing] = useState(false);

    const [passwordForm, setPasswordForm] = useState({
        currentPassword: "",
        newPassword: "",
        confirmPassword: ""
    });


    const [profileForm, setProfileForm] = useState({
        name: initialCustomer.name || "",
        mobile: initialCustomer.mobile || "",
        email: initialCustomer.email || "",
        city: initialCustomer.city || "",
        occupation: initialCustomer.occupation || "",
        income: initialCustomer.income || ""
    });
    const loans = JSON.parse(
        localStorage.getItem("finsarthiLoans") || "[]"
    ).filter(loan => loan.customerId === customer.id);

    const approvedLoans = loans.filter(
        loan => loan.status?.toLowerCase() === "approved"
    );

    const pendingLoans = loans.filter(
        loan => loan.status?.toLowerCase() === "pending"
    );
    function handleProfileChange(e) {
        setProfileForm({
            ...profileForm,
            [e.target.name]: e.target.value
        });
    }

    function handleProfileSave(e) {
        e.preventDefault();

        if (!/^[0-9]{10}$/.test(profileForm.mobile)) {
            alert("Please enter a valid 10-digit mobile number.");
            return;
        }

        if (Number(profileForm.income) <= 0) {
            alert("Please enter a valid monthly income.");
            return;
        }

        const customers = JSON.parse(
            localStorage.getItem("finsarthiCustomers") || "[]"
        );

        const duplicateMobile = customers.some(
            c => c.mobile === profileForm.mobile && c.id !== customer.id
        );

        if (duplicateMobile) {
            alert("This mobile number is already registered.");
            return;
        }

        const updatedCustomer = {
            ...customer,
            ...profileForm
        };

        const updatedCustomers = customers.map(c =>
            c.id === customer.id ? updatedCustomer : c
        );

        localStorage.setItem(
            "finsarthiCustomers",
            JSON.stringify(updatedCustomers)
        );

        setCustomer(updatedCustomer);
        setIsEditing(false);

        alert("Profile updated successfully!");
    }
    function handlePasswordChange(e) {
        e.preventDefault();

        if (passwordForm.currentPassword !== customer.password) {
            alert("Current password is incorrect.");
            return;
        }

        if (passwordForm.newPassword.length < 6) {
            alert("New password must be at least 6 characters.");
            return;
        }

        if (passwordForm.newPassword !== passwordForm.confirmPassword) {
            alert("New passwords do not match.");
            return;
        }

        const customers = JSON.parse(
            localStorage.getItem("finsarthiCustomers") || "[]"
        );

        const updatedCustomer = {
            ...customer,
            password: passwordForm.newPassword
        };

        const updatedCustomers = customers.map(c =>
            c.id === customer.id ? updatedCustomer : c
        );

        localStorage.setItem(
            "finsarthiCustomers",
            JSON.stringify(updatedCustomers)
        );

        setCustomer(updatedCustomer);

        setPasswordForm({
            currentPassword: "",
            newPassword: "",
            confirmPassword: ""
        });

        alert("Password changed successfully!");
    }

    return (
        <div className="customer-dashboard">

            <header className="customer-header">
                <h2>₹ FinSarthi</h2>

                <div>
                    <span>Welcome, {customer.name}</span>
                    <button onClick={onLogout}>Logout</button>
                </div>
            </header>

            <aside className="customer-sidebar">
                <h3>Customer Portal</h3>

                {[
                    "Overview",
                    "My Profile",
                    "My Loans",
                    "Apply for Loan",
                    "Repayments",
                    "Change Password"
                ].map(page => (
                    <button
                        key={page}
                        className={activePage === page ? "active" : ""}
                        onClick={() => setActivePage(page)}
                    >
                        {page}
                    </button>
                ))}
            </aside>

            <main className="customer-content">

                <h2>{activePage}</h2>

                {activePage === "Overview" && (
                    <>
                        <h3>Hello, {customer.name}!</h3>
                        <p>Welcome to your FinSarthi customer account.</p>

                        <div className="customer-stats">
                            <div className="customer-stat-card">
                                <h3>{loans.length}</h3>
                                <p>Total Loan Applications</p>
                            </div>

                            <div className="customer-stat-card">
                                <h3>{approvedLoans.length}</h3>
                                <p>Approved Loans</p>
                            </div>

                            <div className="customer-stat-card">
                                <h3>{pendingLoans.length}</h3>
                                <p>Pending Applications</p>
                            </div>
                        </div>
                    </>
                )}


                {activePage === "My Profile" && (
                    <div className="customer-profile">

                        {!isEditing ? (
                            <>
                                <p><strong>Customer ID:</strong> {customer.id}</p>
                                <p><strong>Name:</strong> {customer.name}</p>
                                <p><strong>Mobile:</strong> {customer.mobile}</p>
                                <p><strong>Email:</strong> {customer.email}</p>
                                <p><strong>City:</strong> {customer.city}</p>
                                <p><strong>Occupation:</strong> {customer.occupation}</p>
                                <p><strong>Monthly Income:</strong> ₹{customer.income}</p>

                                <button
                                    type="button"
                                    onClick={() => {
                                        setProfileForm({
                                            name: customer.name || "",
                                            mobile: customer.mobile || "",
                                            email: customer.email || "",
                                            city: customer.city || "",
                                            occupation: customer.occupation || "",
                                            income: customer.income || ""
                                        });
                                        setIsEditing(true);
                                    }}
                                >
                                    Edit Profile
                                </button>
                            </>
                        ) : (
                            <form className="customer-form" onSubmit={handleProfileSave}>

                                <h3>Edit Your Profile</h3>

                                <label>Full Name</label>
                                <input
                                    name="name"
                                    value={profileForm.name}
                                    onChange={handleProfileChange}
                                    required
                                />

                                <label>Mobile Number</label>
                                <input
                                    name="mobile"
                                    value={profileForm.mobile}
                                    onChange={handleProfileChange}
                                    maxLength="10"
                                    required
                                />

                                <label>Email Address</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={profileForm.email}
                                    onChange={handleProfileChange}
                                />

                                <label>City</label>
                                <input
                                    name="city"
                                    value={profileForm.city}
                                    onChange={handleProfileChange}
                                    required
                                />

                                <label>Occupation</label>
                                <input
                                    name="occupation"
                                    value={profileForm.occupation}
                                    onChange={handleProfileChange}
                                    required
                                />

                                <label>Monthly Income (₹)</label>
                                <input
                                    type="number"
                                    name="income"
                                    min="1"
                                    value={profileForm.income}
                                    onChange={handleProfileChange}
                                    required
                                />

                                <button type="submit">Save Changes</button>

                                <button
                                    type="button"
                                    onClick={() => setIsEditing(false)}
                                >
                                    Cancel
                                </button>

                            </form>
                        )}

                    </div>
                )}


                {activePage === "My Loans" && (
                    <div className="my-loans-section">

                        {loans.length === 0 ? (
                            <p>You have not submitted any loan applications yet.</p>
                        ) : (
                            <div className="table-scroll">
                                <table>
                                    <thead>
                                    <tr>
                                        <th>Loan ID</th>
                                        <th>Application Date</th>
                                        <th>Requested Amount</th>
                                        <th>Approved Amount</th>
                                        <th>Interest</th>
                                        <th>Duration</th>
                                        <th>Purpose</th>
                                        <th>Status</th>
                                        <th>Admin Remarks</th>
                                    </tr>
                                    </thead>

                                    <tbody>
                                    {loans.map(loan => (
                                        <tr key={loan.id}>
                                            <td>
                                                <button
                                                    type="button"
                                                    onClick={() => setSelectedLoan(loan)}
                                                >
                                                    {loan.id}
                                                </button>
                                            </td>

                                            <td>
                                                {loan.applicationDate || "Not available"}
                                            </td>

                                            <td>
                                                ₹{Number(loan.amount).toLocaleString("en-IN")}
                                            </td>

                                            <td>
                                                {loan.approvedAmount != null
                                                    ? `₹${Number(loan.approvedAmount).toLocaleString("en-IN")}`
                                                    : "Not specified"}
                                            </td>

                                            <td>{loan.interest}%</td>

                                            <td>{loan.duration} months</td>

                                            <td>{loan.purpose}</td>

                                            <td>
                                <span className={`loan-status ${loan.status.toLowerCase()}`}>
                                    {loan.status}
                                </span>
                                            </td>

                                            <td>
                                                {loan.adminRemarks || "No remarks"}
                                            </td>
                                        </tr>
                                    ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                        {selectedLoan && activePage === "My Loans" && (
                            <div className="customer-profile">

                                <h2>Loan Application Details</h2>

                                <p>
                                    <strong>Loan ID:</strong> {selectedLoan.id}
                                </p>

                                <p>
                                    <strong>Application Date:</strong>
                                    {" "}
                                    {selectedLoan.applicationDate || "Not available"}
                                </p>

                                <p>
                                    <strong>Requested Amount:</strong>
                                    {" "}
                                    ₹{Number(selectedLoan.amount).toLocaleString("en-IN")}
                                </p>

                                <p>
                                    <strong>Approved Amount:</strong>
                                    {" "}
                                    {selectedLoan.approvedAmount != null
                                        ? `₹${Number(selectedLoan.approvedAmount).toLocaleString("en-IN")}`
                                        : "Not approved yet"}
                                </p>

                                <p>
                                    <strong>Interest Rate:</strong> {selectedLoan.interest}%
                                </p>

                                <p>
                                    <strong>Duration:</strong> {selectedLoan.duration} months
                                </p>

                                <p>
                                    <strong>Purpose:</strong> {selectedLoan.purpose}
                                </p>

                                <p>
                                    <strong>Status:</strong> {selectedLoan.status}
                                </p>

                                <p>
                                    <strong>Admin Remarks:</strong>
                                    {" "}
                                    {selectedLoan.adminRemarks || "No remarks available"}
                                </p>
                                <h3>Application Timeline</h3>

                                <div className="loan-timeline">

                                    {(
                                        selectedLoan.statusHistory || [
                                            {
                                                status: "Submitted",
                                                date: selectedLoan.applicationDate || "Not available",
                                                remarks: "Loan application submitted."
                                            }
                                        ]
                                    ).map((event, index) => (
                                        <div className="timeline-item" key={index}>

                                            <div className="timeline-dot"></div>

                                            <div className="timeline-content">

                                                <h4>{event.status}</h4>

                                                <p>{event.date}</p>

                                                <p>{event.remarks}</p>

                                            </div>

                                        </div>
                                    ))}

                                </div>

                                <button
                                    type="button"
                                    onClick={() => setSelectedLoan(null)}
                                >
                                    Back to My Loans
                                </button>

                            </div>
                        )}

                    </div>
                )}

                {activePage === "Apply for Loan" && (
                    <div className="customer-form">

                        <h3>Apply for a New Loan</h3>
                        <p>Fill in the details below to submit your loan application.</p>

                        <form onSubmit={(e) => {
                            e.preventDefault();

                            const existingLoans = JSON.parse(
                                localStorage.getItem("finsarthiLoans") || "[]"
                            );

                            const nextId = Math.max(
                                0,
                                ...existingLoans.map(
                                    loan => Number(loan.id.replace("LN", "")) || 0
                                )
                            ) + 1;

                            const newLoan = {
                                id: `LN${String(nextId).padStart(3, "0")}`,
                                customerId: customer.id,
                                amount: Number(e.target.amount.value),
                                interest: 12,
                                duration: Number(e.target.duration.value),
                                purpose: e.target.purpose.value,
                                status: "Pending",
                                applicationDate: new Date().toLocaleDateString("en-IN"),
                                adminRemarks: "",
                                approvedAmount: null,
                                statusHistory: [
                                    {
                                        status: "Submitted",
                                        date: new Date().toLocaleString("en-IN"),
                                        remarks: "Loan application submitted successfully."
                                    }
                                ]
                            };

                            const updatedLoans = [...existingLoans, newLoan];

                            localStorage.setItem(
                                "finsarthiLoans",
                                JSON.stringify(updatedLoans)
                            );

                            alert("Loan application submitted successfully!");

                            e.target.reset();
                            setActivePage("My Loans");
                        }}>

                            <label>Loan Amount (₹)</label>
                            <input
                                type="number"
                                name="amount"
                                min="1"
                                placeholder="Enter required loan amount"
                                required
                            />

                            <label>Loan Duration (Months)</label>
                            <input
                                type="number"
                                name="duration"
                                min="1"
                                max="360"
                                placeholder="Enter duration in months"
                                required
                            />

                            <label>Loan Purpose</label>
                            <select name="purpose" required>
                                <option value="Small Business">Small Business</option>
                                <option value="Agriculture">Agriculture</option>
                                <option value="Education">Education</option>
                                <option value="Personal">Personal</option>
                                <option value="Other">Other</option>
                            </select>

                            <button type="submit">
                                Submit Loan Application
                            </button>

                        </form>

                    </div>
                )}


                {activePage === "Repayments" && (
                    <div className="customer-repayments">

                        <h3>My Approved Loans</h3>

                        {approvedLoans.length === 0 ? (
                            <p>You don't have any approved loans yet.</p>
                        ) : (
                            <div className="table-scroll">
                                <table>
                                    <thead>
                                    <tr>
                                        <th>Loan ID</th>
                                        <th>Loan Amount</th>
                                        <th>Monthly EMI</th>
                                        <th>Amount Paid</th>
                                        <th>Outstanding Principal</th>
                                    </tr>
                                    </thead>

                                    <tbody>
                                    {approvedLoans.map(loan => {
                                        const repayments = JSON.parse(
                                            localStorage.getItem("finsarthiRepayments") || "[]"
                                        );

                                        const paid = repayments
                                            .filter(payment => payment.loanId === loan.id)
                                            .reduce((total, payment) => total + Number(payment.amount), 0);

                                        const amount = Number(loan.amount);
                                        const rate = Number(loan.interest) / 12 / 100;
                                        const months = Number(loan.duration);

                                        const emi = rate === 0
                                            ? amount / months
                                            : (amount * rate * Math.pow(1 + rate, months)) /
                                            (Math.pow(1 + rate, months) - 1);

                                        return (
                                            <tr key={loan.id}>
                                                <td>{loan.id}</td>
                                                <td>₹{amount.toLocaleString("en-IN")}</td>
                                                <td>₹{emi.toFixed(2)}</td>
                                                <td>₹{paid.toFixed(2)}</td>
                                                <td>₹{Math.max(0, amount - paid).toFixed(2)}</td>
                                            </tr>
                                        );
                                    })}
                                    </tbody>
                                </table>
                            </div>
                        )}

                        <h3 style={{ marginTop: "30px" }}>My Repayment History</h3>

                        {(() => {
                            const repayments = JSON.parse(
                                localStorage.getItem("finsarthiRepayments") || "[]"
                            );

                            const myRepayments = repayments.filter(payment =>
                                loans.some(loan => loan.id === payment.loanId)
                            );

                            return myRepayments.length === 0 ? (
                                <p>No repayments recorded yet.</p>
                            ) : (
                                <div className="table-scroll">
                                    <table>
                                        <thead>
                                        <tr>
                                            <th>Payment ID</th>
                                            <th>Loan ID</th>
                                            <th>Amount Paid</th>
                                            <th>Payment Date</th>
                                        </tr>
                                        </thead>

                                        <tbody>
                                        {myRepayments.map(payment => (
                                            <tr key={payment.id}>
                                                <td>{payment.id}</td>
                                                <td>{payment.loanId}</td>
                                                <td>₹{Number(payment.amount).toLocaleString("en-IN")}</td>
                                                <td>{payment.date}</td>
                                            </tr>
                                        ))}
                                        </tbody>
                                    </table>
                                </div>
                            );
                        })()}

                    </div>
                )}
                {activePage === "Change Password" && (
                    <div className="customer-profile">
                        <h2>Change Password</h2>

                        <form
                            className="customer-form"
                            onSubmit={handlePasswordChange}
                        >
                            <label>Current Password</label>
                            <input
                                type="password"
                                value={passwordForm.currentPassword}
                                onChange={e =>
                                    setPasswordForm({
                                        ...passwordForm,
                                        currentPassword: e.target.value
                                    })
                                }
                                required
                            />

                            <label>New Password</label>
                            <input
                                type="password"
                                value={passwordForm.newPassword}
                                onChange={e =>
                                    setPasswordForm({
                                        ...passwordForm,
                                        newPassword: e.target.value
                                    })
                                }
                                minLength="6"
                                required
                            />

                            <label>Confirm New Password</label>
                            <input
                                type="password"
                                value={passwordForm.confirmPassword}
                                onChange={e =>
                                    setPasswordForm({
                                        ...passwordForm,
                                        confirmPassword: e.target.value
                                    })
                                }
                                minLength="6"
                                required
                            />

                            <button type="submit">Update Password</button>
                        </form>
                    </div>
                )}
            </main>
        </div>
    );
}

export default CustomerDashboard;
