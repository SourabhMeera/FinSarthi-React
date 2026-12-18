
import { useState, useEffect } from "react";
import Customers from "./Customers";
import Loans from "./Loans";
import EMICalculator from "./EMICalculator";
import Repayments from "./Repayments";
import Reports from "./Reports";
import AdminSettings from "./AdminSettings";
function Dashboard({ onLogout }) {
    const [activePage, setActivePage] = useState("Dashboard");

    const [customers, setCustomers] = useState([]);
    const [loans, setLoans] = useState([]);
    const [repayments, setRepayments] = useState([]);

    function loadDashboardData() {
        const savedCustomers = JSON.parse(
            localStorage.getItem("finsarthiCustomers") || "[]"
        );

        const savedLoans = JSON.parse(
            localStorage.getItem("finsarthiLoans") || "[]"
        );
        const savedRepayments = JSON.parse(
            localStorage.getItem("finsarthiRepayments") || "[]"
        );

        setCustomers(savedCustomers);
        setLoans(savedLoans);
        setRepayments(savedRepayments);
    }

    useEffect(() => {
        loadDashboardData();
    }, []);

    function openPage(page) {
        setActivePage(page);
        loadDashboardData();
    }

    const totalCustomers = customers.length;
    const customerGrowthData = Array.from({ length: 6 }, (_, index) => {
        const date = new Date();
        date.setDate(1);
        date.setMonth(date.getMonth() - (5 - index));

        const monthKey = `${date.getFullYear()}-${String(
            date.getMonth() + 1
        ).padStart(2, "0")}`;

        const total = customers.filter(customer => {
            if (!customer.registrationDate) return false;

            const [, month, year] = customer.registrationDate.split("/");

            return `${year}-${month.padStart(2, "0")}` === monthKey;
        }).length;

        return {
            label: date.toLocaleDateString("en-IN", {
                month: "short",
                year: "2-digit"
            }),
            total
        };
    });
    const totalRepaymentsCollected = repayments.reduce(
        (total, payment) => total + Number(payment.amount || 0),
        0
    );
    const monthlyRepaymentData = Array.from({ length: 6 }, (_, index) => {
        const date = new Date();
        date.setDate(1);
        date.setMonth(date.getMonth() - (5 - index));

        const monthKey = `${date.getFullYear()}-${String(
            date.getMonth() + 1
        ).padStart(2, "0")}`;

        const total = repayments.reduce((sum, payment) => {
            const [day, month, year] = String(payment.date).split("/");

            if (!day || !month || !year) return sum;

            const paymentMonthKey = `${year}-${month.padStart(2, "0")}`;

            return paymentMonthKey === monthKey
                ? sum + Number(payment.amount || 0)
                : sum;
        }, 0);

        return {
            label: date.toLocaleDateString("en-IN", {
                month: "short",
                year: "2-digit"
            }),
            total
        };
    });

    const approvedLoans = loans.filter(
        loan => loan.status === "Approved"
    );

    const totalLoansIssued = approvedLoans.reduce(
        (total, loan) => total + Number(loan.amount), 0
    );
    const totalOutstanding = approvedLoans.reduce(
        (total, loan) => total + Number(loan.remainingAmount ?? loan.amount ?? 0),
        0
    );

    const activeLoans = approvedLoans.length;

    const pendingApplications = loans.filter(
        loan => loan.status === "Pending"
    ).length;
    const rejectedLoans = loans.filter(
        loan => loan.status === "Rejected"
    ).length;
    return (
        <div className="dashboard-layout">


            <aside className="sidebar">

                <div className="sidebar-brand">
                    <div className="sidebar-logo">₹</div>
                    <div className="brand-info">
                        <h2>FinSarthi</h2>
                        <span>SMART MICROFINANCE</span>
                    </div>
                </div>

                <div className="sidebar-menu">
                    <p className="nav-heading">WORKSPACE</p>

                    <nav>
                        <a
                            className={activePage === "Dashboard" ? "active" : ""}
                            onClick={() => openPage("Dashboard")}
                        >
                            <span className="nav-icon">▦</span>
                            <span>Dashboard</span>
                        </a>

                        <a
                            className={activePage === "Customers" ? "active" : ""}
                            onClick={() => openPage("Customers")}
                        >
                            <span className="nav-icon">👥</span>
                            <span>Customers</span>
                        </a>

                        <a
                            className={activePage === "Loans" ? "active" : ""}
                            onClick={() => openPage("Loans")}
                        >
                            <span className="nav-icon">₹</span>
                            <span>Loan Management</span>
                        </a>

                        <a
                            className={activePage === "EMI Calculator" ? "active" : ""}
                            onClick={() => openPage("EMI Calculator")}
                        >
                            <span className="nav-icon">🧮</span>
                            <span>EMI Calculator</span>
                        </a>

                        <a
                            className={activePage === "Repayments" ? "active" : ""}
                            onClick={() => openPage("Repayments")}
                        >
                            <span className="nav-icon">💳</span>
                            <span>Repayment Management</span>
                        </a>

                        <a
                            className={activePage === "Reports" ? "active" : ""}
                            onClick={() => openPage("Reports")}
                        >
                            <span className="nav-icon">📈</span>
                            <span>Reports & Analytics</span>
                        </a>

                        <p className="nav-heading settings-heading">SYSTEM</p>

                        <a
                            className={activePage === "Admin Settings" ? "active" : ""}
                            onClick={() => openPage("Admin Settings")}
                        >
                            <span className="nav-icon">⚙️</span>
                            <span>Admin Settings</span>
                        </a>
                    </nav>
                </div>

                <div className="sidebar-bottom">
                    <div className="sidebar-user">
                        <div className="user-avatar">A</div>
                        <div>
                            <strong>Administrator</strong>
                            <span>System Admin</span>
                        </div>
                    </div>

                    <a className="logout-link" onClick={onLogout}>
                        <span className="nav-icon">↪</span>
                        <span>Logout</span>
                    </a>
                </div>

            </aside>

            <main className="dashboard-main">

                {activePage === "Dashboard" && (
                    <>

                        <header className="topbar">

                            <div className="topbar-greeting">
                                <div className="greeting-title">
                                    <div>
                                        <h2>Welcome back, Admin! 👋</h2>
                                        <p>Here's what's happening with your FinSarthi today.</p>
                                    </div>
                                </div>

                                <p className="dashboard-date">
                                    {new Date().toLocaleDateString("en-IN", {
                                        weekday: "long",
                                        day: "numeric",
                                        month: "long",
                                        year: "numeric"
                                    })}
                                </p>
                            </div>

                            <div className="admin-profile topbar-profile">
                                <div className="admin-avatar">A</div>
                                <div>
                                    <strong>Administrator</strong>
                                    <span>System Admin</span>
                                </div>
                                <div className="profile-indicator"></div>
                            </div>

                        </header>


                        <section className="stats-grid">

                            <div className="stat-card">
                                <div className="stat-card-top">
                                    <div className="stat-icon">👥</div>
                                    <span className="stat-label">CUSTOMERS</span>
                                </div>
                                <h2>{totalCustomers.toLocaleString("en-IN")}</h2>
                                <p>Total Customers</p>
                                <span className="stat-description">Registered customers</span>
                            </div>

                            <div className="stat-card">
                                <div className="stat-card-top">
                                    <div className="stat-icon">💰</div>
                                    <span className="stat-label">LOAN PORTFOLIO</span>
                                </div>
                                <h2>₹{totalLoansIssued.toLocaleString("en-IN")}</h2>
                                <p>Total Loans Issued</p>
                                <span className="stat-description">Approved loan amount</span>
                            </div>

                            <div className="stat-card">
                                <div className="stat-card-top">
                                    <div className="stat-icon">📊</div>
                                    <span className="stat-label">ACTIVE</span>
                                </div>
                                <h2>{activeLoans}</h2>
                                <p>Active Loans</p>
                                <span className="stat-description">Approved applications</span>
                            </div>

                            <div className="stat-card">
                                <div className="stat-card-top">
                                    <div className="stat-icon">⏳</div>
                                    <span className="stat-label">PENDING</span>
                                </div>
                                <h2>{pendingApplications}</h2>
                                <p>Pending Applications</p>
                                <span className="stat-description">Awaiting approval</span>
                            </div>

                            <div className="stat-card">
                                <div className="stat-card-top">
                                    <div className="stat-icon">₹</div>
                                    <span className="stat-label">COLLECTIONS</span>
                                </div>
                                <h2>₹{totalRepaymentsCollected.toLocaleString("en-IN")}</h2>
                                <p>Repayments Collected</p>
                                <span className="stat-description">Total payments received</span>
                            </div>

                        </section>
                        <section className="dashboard-panel portfolio-summary">
                            <h3>Loan Portfolio Summary</h3>

                            <div className="portfolio-grid">
                                <div className="portfolio-item">
                                    <span>Total Loans Issued</span>
                                    <h2>₹{totalLoansIssued.toLocaleString("en-IN")}</h2>
                                </div>

                                <div className="portfolio-item">
                                    <span>Outstanding Principal</span>
                                    <h2>₹{totalOutstanding.toLocaleString("en-IN")}</h2>
                                </div>

                                <div className="portfolio-item">
                                    <span>Repayments Collected</span>
                                    <h2>₹{totalRepaymentsCollected.toLocaleString("en-IN")}</h2>
                                </div>

                                <div className="portfolio-item">
                                    <span>Loan Approval Rate</span>
                                    <h2>
                                        {loans.length
                                            ? ((activeLoans / loans.length) * 100).toFixed(1)
                                            : "0.0"}%
                                    </h2>
                                </div>
                            </div>
                        </section>
                        <section className="quick-actions dashboard-panel">
                            <h3>Quick Actions</h3>

                            <div className="quick-actions-grid">
                                <button onClick={() => openPage("Customers")}>
                                    + Add Customer
                                </button>

                                <button onClick={() => openPage("Loans")}>
                                    + New Loan
                                </button>

                                <button onClick={() => openPage("EMI Calculator")}>
                                    Calculate EMI
                                </button>

                                <button onClick={() => openPage("Reports")}>
                                    View Reports
                                </button>
                            </div>
                        </section>
                        <div className="analytics-grid">
                        <section className="dashboard-panel loan-analytics">
                            <h3>Loan Status Analytics</h3>

                            <div className="loan-status-grid">

                                <div className="loan-status-item">
                                    <span>Approved</span>
                                    <h2>{activeLoans}</h2>
                                    <div className="chart-track">
                                        <div
                                            className="chart-bar approved-bar"
                                            style={{
                                                width: `${loans.length ? (activeLoans / loans.length) * 100 : 0}%`
                                            }}
                                        ></div>
                                    </div>
                                </div>

                                <div className="loan-status-item">
                                    <span>Pending</span>
                                    <h2>{pendingApplications}</h2>
                                    <div className="chart-track">
                                        <div
                                            className="chart-bar pending-bar"
                                            style={{
                                                width: `${loans.length ? (pendingApplications / loans.length) * 100 : 0}%`
                                            }}
                                        ></div>
                                    </div>
                                </div>

                                <div className="loan-status-item">
                                    <span>Rejected</span>
                                    <h2>{rejectedLoans}</h2>
                                    <div className="chart-track">
                                        <div
                                            className="chart-bar rejected-bar"
                                            style={{
                                                width: `${loans.length ? (rejectedLoans / loans.length) * 100 : 0}%`
                                            }}
                                        ></div>
                                    </div>
                                </div>

                            </div>

                        </section>

                        <section className="dashboard-panel loan-amount-chart">
                            <h3>Approved Loan Amount Overview</h3>

                            <div className="loan-chart-content">
                                {approvedLoans.length === 0 ? (
                                    <p>No approved loans available yet.</p>
                                ) : (
                                    approvedLoans.map(loan => (
                                        <div className="loan-chart-item" key={loan.id}>
                                            <div className="loan-chart-info">
                                                <span>{loan.id}</span>
                                                <strong>
                                                    ₹{Number(loan.amount).toLocaleString("en-IN")}
                                                </strong>
                                            </div>

                                            <div className="chart-track">
                                                <div
                                                    className="chart-bar amount-bar"
                                                    style={{
                                                        width: `${(Number(loan.amount) / Math.max(...approvedLoans.map(item => Number(item.amount)))) * 100}%`
                                                    }}
                                                ></div>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        </section>
                        </div>
                        <div className="dashboard-bottom-grid">
                        <section className="dashboard-panel monthly-repayment-chart">
                            <h3>Monthly Repayment Trend</h3>
                            <p className="chart-subtitle">
                                Repayment collections over the last six months
                            </p>

                            <div className="monthly-chart-list">
                                {monthlyRepaymentData.map((item) => (
                                    <div className="monthly-chart-item" key={item.label}>
                                        <div className="monthly-chart-info">
                                            <span>{item.label}</span>
                                            <strong>
                                                ₹{item.total.toLocaleString("en-IN")}
                                            </strong>
                                        </div>

                                        <div className="chart-track">
                                            <div
                                                className="chart-bar amount-bar"
                                                style={{
                                                    width: `${
                                                        Math.max(...monthlyRepaymentData.map(
                                                            month => month.total
                                                        )) > 0
                                                            ? (item.total / Math.max(
                                                            ...monthlyRepaymentData.map(
                                                                month => month.total
                                                            )
                                                        )) * 100
                                                            : 0
                                                    }%`
                                                }}
                                            ></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>

                        <section className="customer-growth-chart dashboard-panel">
                            <h3>Customer Growth</h3>
                            <p className="chart-subtitle">
                                New customer registrations over the last 6 months
                            </p>

                            <div className="monthly-chart-list">
                                {customerGrowthData.map((item, index) => {
                                    const maxTotal = Math.max(
                                        ...customerGrowthData.map(data => data.total),
                                        1
                                    );

                                    const percentage = (item.total / maxTotal) * 100;

                                    return (
                                        <div className="monthly-chart-item" key={index}>
                                            <div className="monthly-chart-info">
                                                <span>{item.label}</span>
                                                <strong>{item.total} customers</strong>
                                            </div>

                                            <div className="chart-track">
                                                <div
                                                    className="chart-bar amount-bar"
                                                    style={{ width: `${percentage}%` }}
                                                ></div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </section>
                        <section className="dashboard-panel recent-activity">
                            <div className="activity-header">
                                <div>
                                    <h3>Recent Activity</h3>
                                    <p>Latest transactions and account updates</p>
                                </div>
                                <span className="activity-live">Live Overview</span>
                            </div>

                            <div className="activity-list">

                                {repayments.slice(-3).reverse().map(payment => (
                                    <div className="activity-item" key={payment.id}>
                                        <div className="activity-icon repayment-icon">₹</div>

                                        <div className="activity-details">
                                            <strong>Repayment Received</strong>
                                            <p>
                                                {payment.customerName} paid ₹
                                                {Number(payment.amount).toLocaleString("en-IN")}
                                            </p>
                                            <span>{payment.date}</span>
                                        </div>

                                        <span className="activity-status success-status">
                    Received
                </span>
                                    </div>
                                ))}

                                {loans.slice(-3).reverse().map(loan => (
                                    <div className="activity-item" key={loan.id}>
                                        <div className="activity-icon loan-icon">↗</div>

                                        <div className="activity-details">
                                            <strong>Loan Application</strong>
                                            <p>
                                                {loan.id} — ₹
                                                {Number(loan.amount).toLocaleString("en-IN")}
                                            </p>
                                            <span>Application update</span>
                                        </div>

                                        <span className={`activity-status ${
                                            loan.status === "Approved"
                                                ? "success-status"
                                                : loan.status === "Rejected"
                                                    ? "danger-status"
                                                    : "pending-status"
                                        }`}>
                    {loan.status}
                </span>
                                    </div>
                                ))}

                                {customers.slice(-3).reverse().map(customer => (
                                    <div className="activity-item" key={customer.id}>
                                        <div className="activity-icon customer-icon">👤</div>

                                        <div className="activity-details">
                                            <strong>New Customer Registered</strong>
                                            <p>{customer.name}</p>
                                            <span>Customer ID: {customer.id}</span>
                                        </div>

                                        <span className="activity-status new-status">
                    New
                </span>
                                    </div>
                                ))}

                                {repayments.length === 0 &&
                                    loans.length === 0 &&
                                    customers.length === 0 && (
                                        <p>No recent activity available.</p>
                                    )}

                            </div>
                        </section>
                        </div>
                        <section className="dashboard-panel">
                            <h3>Recent Customer Activity</h3>

                            <div className="table-scroll">
                                <table>
                                    <thead>
                                    <tr>
                                        <th>Customer ID</th>
                                        <th>Name</th>
                                        <th>Mobile</th>
                                        <th>City</th>
                                    </tr>
                                    </thead>

                                    <tbody>
                                    {customers.slice(-5).reverse().map(customer => (
                                        <tr key={customer.id}>
                                            <td>{customer.id}</td>
                                            <td>{customer.name}</td>
                                            <td>{customer.mobile}</td>
                                            <td>{customer.city}</td>
                                        </tr>
                                    ))}

                                    {customers.length === 0 && (
                                        <tr>
                                            <td colSpan="4">No customers registered yet.</td>
                                        </tr>
                                    )}
                                    </tbody>
                                </table>
                            </div>
                        </section>
                    </>
                )}

                {activePage === "Dashboard" && (
                    <section className="dashboard-panel">
                        <h3>Recent Loan Applications</h3>

                        <div className="table-scroll">
                            <table>
                                <thead>
                                <tr>
                                    <th>Loan ID</th>
                                    <th>Customer</th>
                                    <th>Amount</th>
                                    <th>Purpose</th>
                                    <th>Status</th>
                                </tr>
                                </thead>

                                <tbody>
                                {loans.slice(-5).reverse().map(loan => {
                                    const customer = customers.find(
                                        c => c.id === loan.customerId
                                    );

                                    return (
                                        <tr key={loan.id}>
                                            <td>{loan.id}</td>
                                            <td>{customer ? customer.name : "Unknown"}</td>
                                            <td>₹{Number(loan.amount).toLocaleString("en-IN")}</td>
                                            <td>{loan.purpose}</td>
                                            <td>
                  <span className={`loan-status ${loan.status.toLowerCase()}`}>
                    {loan.status}
                  </span>
                                            </td>
                                        </tr>
                                    );
                                })}

                                {loans.length === 0 && (
                                    <tr>
                                        <td colSpan="5">No loan applications submitted yet.</td>
                                    </tr>
                                )}
                                </tbody>
                            </table>
                        </div>
                    </section>
                )}

                {activePage === "Customers" && <Customers />}

                {activePage === "Loans" && <Loans />}
                {activePage === "EMI Calculator" && <EMICalculator />}
                {activePage === "Repayments" && <Repayments />}
                {activePage === "Reports" && <Reports />}
                {activePage === "Admin Settings" && <AdminSettings />}

            </main>
        </div>
    );
}

export default Dashboard;
