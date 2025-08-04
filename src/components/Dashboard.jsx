import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Chatroom from "./Chatroom";

// Simple toast component
function Toast({ message, onClose }) {
    if (!message) return null;
    setTimeout(onClose, 2000);
    return (
        <div
            style={{
                position: "fixed",
                top: 20,
                right: 20,
                background: "#444",
                color: "#fff",
                padding: "8px 16px",
                borderRadius: 6,
                zIndex: 1000,
                fontSize: 14,
            }}
        >
            {message}
        </div>
    );
}

function Dashboard() {
    const navigate = useNavigate();
    const [rooms, setRooms] = useState(["general", "tech"]);
    const [roomInput, setRoomInput] = useState("");
    const [toastMsg, setToastMsg] = useState("");
    const [activeRoom, setActiveRoom] = useState(null);

    const handleCreateRoom = (e) => {
        e.preventDefault();
        const trimmed = roomInput.trim().toLowerCase();
        if (!trimmed || rooms.includes(trimmed)) return;
        setRooms((prev) => [...prev, trimmed]);
        setToastMsg(`Room "${trimmed}" added`);
        setRoomInput("");
    };

    const handleDeleteRoom = (room) => {
        setRooms((prev) => prev.filter((r) => r !== room));
        setToastMsg(`Removed room "${room}"`);
        if (activeRoom === room) setActiveRoom(null);
    };

    const handleLogout = () => {
        localStorage.removeItem("auth"); // Clear any auth data
        navigate("/");
    };

    return (
        <div
            style={{
                maxWidth: 400,
                margin: "40px auto",
                padding: 24,
                borderRadius: 10,
                boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                background: "#fff",
                fontFamily: "sans-serif",
            }}
        >
            <div
                style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: 16,
                }}
            >
                <h3>Dashboard</h3>
                <button
                    onClick={handleLogout}
                    style={{
                        padding: "6px 12px",
                        borderRadius: 6,
                        background: "#d32f2f",
                        color: "#fff",
                        border: "none",
                        fontWeight: 600,
                        cursor: "pointer",
                    }}
                >
                    Logout
                </button>
            </div>

            {activeRoom ? (
                <>
                    <button onClick={() => setActiveRoom(null)} style={{ marginBottom: 12 }}>
                        ← Back
                    </button>
                    <Chatroom chatroom={activeRoom} />
                </>
            ) : (
                <>
                    <form onSubmit={handleCreateRoom} style={{ display: "flex", gap: 8, marginBottom: 16 }}>
                        <input
                            value={roomInput}
                            onChange={(e) => setRoomInput(e.target.value)}
                            placeholder="New room name"
                            style={{
                                flex: 1,
                                padding: 8,
                                borderRadius: 6,
                                border: "1px solid #ccc",
                            }}
                        />
                        <button
                            type="submit"
                            style={{
                                padding: "8px 16px",
                                borderRadius: 6,
                                background: "#0078d4",
                                color: "#fff",
                                border: "none",
                            }}
                        >
                            Add
                        </button>
                    </form>

                    <ul style={{ listStyle: "none", padding: 0 }}>
                        {rooms.map((room) => (
                            <li
                                key={room}
                                style={{
                                    display: "flex",
                                    justifyContent: "space-between",
                                    alignItems: "center",
                                    marginBottom: 8,
                                }}
                            >
                                <span
                                    style={{ cursor: "pointer", color: "#0078d4" }}
                                    onClick={() => setActiveRoom(room)}
                                >
                                    {room}
                                </span>
                                <button
                                    onClick={() => handleDeleteRoom(room)}
                                    style={{
                                        background: "#d32f2f",
                                        color: "#fff",
                                        border: "none",
                                        borderRadius: 6,
                                        padding: "4px 10px",
                                        cursor: "pointer",
                                    }}
                                >
                                    Delete
                                </button>
                            </li>
                        ))}
                    </ul>

                    <Toast message={toastMsg} onClose={() => setToastMsg("")} />
                </>
            )}
        </div>
    );
}

export default Dashboard;
