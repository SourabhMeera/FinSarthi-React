
import { useState } from "react";

function AdminSettings() {
    const [profile, setProfile] = useState(() => {
        return JSON.parse(
            localStorage.getItem("finsarthiAdmin") ||
            JSON.stringify({
                name: "Administrator",
                email: "admin@finsarthi.com"
            })
        );
    });

    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    function handleProfileSave(e) {
        e.preventDefault();

        if (!profile.name.trim() || !profile.email.trim()) {
            alert("Please fill in all profile details.");
            return;
        }

        localStorage.setItem("finsarthiAdmin", JSON.stringify(profile));
        alert("Profile updated successfully!");
    }

    function handlePasswordChange(e) {
        e.preventDefault();

        if (password.length < 6) {
            alert("Password must contain at least 6 characters.");
            return;
        }

        if (password !== confirmPassword) {
            alert("Passwords do not match.");
            return;
        }

        localStorage.setItem("finsarthiAdminPassword", password);

        setPassword("");
        setConfirmPassword("");

        alert("Demo password updated successfully!");
    }

    return (
        <div className="dashboard-panel">
            <h2>Admin Profile & Settings</h2>
            <p>Manage administrator details and account settings.</p>

            <h3>Admin Profile</h3>

            <form className="customer-form" onSubmit={handleProfileSave}>
                <label>Admin Name</label>
                <input
                    type="text"
                    value={profile.name}
                    onChange={(e) =>
                        setProfile({ ...profile, name: e.target.value })
                    }
                    required
                />

                <label>Email Address</label>
                <input
                    type="email"
                    value={profile.email}
                    onChange={(e) =>
                        setProfile({ ...profile, email: e.target.value })
                    }
                    required
                />

                <button type="submit">Save Profile</button>
            </form>

            <hr />

            <h3>Change Demo Password</h3>

            <form className="customer-form" onSubmit={handlePasswordChange}>
                <label>New Password</label>
                <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter new password"
                    required
                />

                <label>Confirm New Password</label>
                <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Confirm new password"
                    required
                />

                <button type="submit">Update Password</button>
            </form>
        </div>
    );
}

export default AdminSettings;
