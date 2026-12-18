
import { useState } from "react";

function Customers() {
    const [customers, setCustomers] = useState(() => {
        return JSON.parse(localStorage.getItem("finsarthiCustomers") || "[]");
    });
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCustomer, setSelectedCustomer] = useState(null);
    const [editingCustomerId, setEditingCustomerId] = useState(null);
    const [form, setForm] = useState({
        name: "",
        mobile: "",
        email: "",
        city: "",
        occupation: "",
        income: ""
    });

    function handleChange(e) {
        setForm({ ...form, [e.target.name]: e.target.value });
    }
    function handleDelete(customerId) {
        const customerLoans = JSON.parse(
            localStorage.getItem("finsarthiLoans") || "[]"
        );

        if (customerLoans.some(loan => loan.customerId === customerId)) {
            alert("This customer has loan records and cannot be deleted.");
            return;
        }

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this customer?"
        );

        if (!confirmDelete) return;

        const updated = customers.filter(
            customer => customer.id !== customerId
        );

        setCustomers(updated);
        localStorage.setItem("finsarthiCustomers", JSON.stringify(updated));

        alert("Customer deleted successfully!");
    }
    function handleSubmit(e) {
        e.preventDefault();



        if (!form.income || Number(form.income) <= 0) {
            alert("Please enter a valid monthly income.");
            return;
        }

        if (!/^[0-9]{10}$/.test(form.mobile)) {
            alert("Please enter a valid 10-digit mobile number.");
            return;
        }

        if (
            customers.some(
                c => c.mobile === form.mobile && c.id !== editingCustomerId
            )
        ) {
            alert("This mobile number is already registered.");
            return;
        }

        let updated;

        if (editingCustomerId) {
            updated = customers.map((customer) =>
                customer.id === editingCustomerId
                    ? { ...customer, ...form }
                    : customer
            );

            setEditingCustomerId(null);
        } else {
            const newCustomer = {
                id: `CUS${String(
                    Math.max(
                        0,
                        ...customers.map(c => Number(c.id.replace("CUS", "")) || 0)
                    ) + 1
                ).padStart(3, "0")}`,
                ...form,
                registrationDate: new Date().toLocaleDateString("en-IN")
            };

            updated = [...customers, newCustomer];
        }

        setCustomers(updated);
        localStorage.setItem("finsarthiCustomers", JSON.stringify(updated));

        setForm({
            name: "",
            mobile: "",
            email: "",
            city: "",
            occupation: "",
            income: ""
        });

        alert("Customer registered successfully!");
    }
    const filteredCustomers = customers.filter((customer) =>
        customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        customer.mobile.includes(searchTerm) ||
        customer.id.toLowerCase().includes(searchTerm.toLowerCase())
    );
    return (
        <div className="dashboard-panel">
            <h2>Customer Management</h2>
            <p>Register and manage FinSarthi customers.</p>

            <form className="customer-form" onSubmit={handleSubmit}>
                <label>Full Name</label>
                <input name="name" value={form.name} onChange={handleChange} required />

                <label>Mobile Number</label>
                <input name="mobile" value={form.mobile} onChange={handleChange}
                       maxLength="10" required />

                <label>Email</label>
                <input name="email" type="email" value={form.email}
                       onChange={handleChange} />

                <label>City</label>
                <input name="city" value={form.city} onChange={handleChange} required />

                <label>Occupation</label>
                <input name="occupation" value={form.occupation}
                       onChange={handleChange} required />

                <label>Monthly Income (₹)</label>
                <input name="income" type="number" value={form.income}
                       onChange={handleChange} required />

                <button type="submit">
                    {editingCustomerId ? "Save Changes" : "Register Customer"}
                </button>
                {editingCustomerId && (
                    <button
                        type="button"
                        onClick={() => {
                            setEditingCustomerId(null);
                            setForm({
                                name: "",
                                mobile: "",
                                email: "",
                                city: "",
                                occupation: "",
                                income: ""
                            });
                        }}
                    >
                        Cancel Edit
                    </button>
                )}
            </form>

            <h3 style={{ marginTop: "30px" }}>Registered Customers</h3>

            <div className="table-scroll">

                <div className="customer-search">
                    <input
                        type="text"
                        placeholder="Search by name, mobile or Customer ID..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                <table>
                    <thead>
                    <tr>
                        <th>Customer ID</th>
                        <th>Name</th>
                        <th>Mobile</th>
                        <th>City</th>
                        <th>Occupation</th>
                        <th>Income</th>
                        <th>Actions</th>
                    </tr>
                    </thead>

                    <tbody>
                    {filteredCustomers.map((customer) => ( (
                        <tr key={customer.id}>
                            <td>{customer.id}</td>
                            <td>{customer.name}</td>
                            <td>{customer.mobile}</td>
                            <td>{customer.city}</td>
                            <td>{customer.occupation}</td>
                            <td>₹{customer.income}</td>
                            <td>
                                <button
                                    type="button"
                                    onClick={() => setSelectedCustomer(customer)}
                                >
                                    View
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setEditingCustomerId(customer.id);
                                        setForm({
                                            name: customer.name,
                                            mobile: customer.mobile,
                                            email: customer.email,
                                            city: customer.city,
                                            occupation: customer.occupation,
                                            income: customer.income
                                        });
                                    }}
                                >
                                    Edit
                                </button>
                                <button
                                    type="button"
                                    onClick={() => handleDelete(customer.id)}
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    )))}

                    {customers.length === 0 && (
                        <tr>
                            <td colSpan="6">No customers registered yet.</td>
                        </tr>
                    )}
                    </tbody>
                </table>
            </div>
            {selectedCustomer && (
                <div className="customer-modal-overlay">
                    <div className="customer-modal">
                        <h2>Customer Details</h2>

                        <p><strong>Customer ID:</strong> {selectedCustomer.id}</p>
                        <p><strong>Name:</strong> {selectedCustomer.name}</p>
                        <p><strong>Mobile:</strong> {selectedCustomer.mobile}</p>
                        <p><strong>Email:</strong> {selectedCustomer.email}</p>
                        <p><strong>City:</strong> {selectedCustomer.city}</p>
                        <p><strong>Occupation:</strong> {selectedCustomer.occupation}</p>
                        <p><strong>Monthly Income:</strong> ₹{selectedCustomer.income}</p>

                        <button
                            type="button"
                            onClick={() => setSelectedCustomer(null)}
                        >
                            Close
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Customers;
