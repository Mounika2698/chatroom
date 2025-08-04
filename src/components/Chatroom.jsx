import React, { useState, useRef, useEffect } from "react";

const DUMMY_MESSAGES = Array.from({ length: 100 }, (_, i) => ({
    id: i + 1,
    user: i % 2 === 0 ? "User" : "Bot",
    text: i % 2 === 0 ? `Message from user ${i + 1}` : `Reply ${i + 1}`,
    time: new Date(Date.now() - (100 - i) * 60000).toLocaleTimeString(),
    image: null,
}));

function Chatroom() {
    const [messages, setMessages] = useState(DUMMY_MESSAGES.slice(-20));
    const [page, setPage] = useState(1);
    const [input, setInput] = useState("");
    const [botTyping, setBotTyping] = useState(false);
    const [uploadImg, setUploadImg] = useState(null);
    const [toast, setToast] = useState("");
    const chatEndRef = useRef(null);

    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, botTyping]);

    const sendMessage = () => {
        if (!input && !uploadImg) return;

        const newMessage = {
            id: messages.length + 1,
            user: "User",
            text: input,
            time: new Date().toLocaleTimeString(),
            image: uploadImg,
        };

        setMessages((prev) => [...prev, newMessage]);
        setInput("");
        setUploadImg(null);
        setToast("Message sent");
        setBotTyping(true);

        setTimeout(() => {
            const reply = {
                id: messages.length + 2,
                user: "Bot",
                text: "This is a sample reply.",
                time: new Date().toLocaleTimeString(),
                image: null,
            };
            setMessages((prev) => [...prev, reply]);
            setBotTyping(false);
        }, 2000);
    };

    const fetchOlderMessages = () => {
        const start = Math.max(0, DUMMY_MESSAGES.length - (page + 1) * 20);
        const end = DUMMY_MESSAGES.length - page * 20;
        const older = DUMMY_MESSAGES.slice(start, end);
        setMessages((prev) => [...older, ...prev]);
        setPage((prev) => prev + 1);
        setToast("Older messages loaded");
    };

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = () => setUploadImg(reader.result);
        reader.readAsDataURL(file);
    };

    const copyToClipboard = (text) => {
        navigator.clipboard.writeText(text);
        setToast("Copied");
    };

    return (
        <div
            style={{
                maxWidth: 500,
                margin: "40px auto",
                padding: 24,
                borderRadius: 10,
                background: "#fff",
                boxShadow: "0 0 12px rgba(0,0,0,0.05)",
                fontFamily: "Arial, sans-serif",
            }}
        >
            <h3>Dev Chatroom</h3>
            <button onClick={fetchOlderMessages} style={{ marginBottom: 12 }}>
                Load Older
            </button>
            <div
                style={{
                    height: 400,
                    overflowY: "auto",
                    display: "flex",
                    flexDirection: "column-reverse",
                    border: "1px solid #ccc",
                    borderRadius: 6,
                    padding: 12,
                    background: "#fafafa",
                }}
            >
                <div ref={chatEndRef} />
                {messages.map((msg) => (
                    <div
                        key={msg.id}
                        style={{
                            background: msg.user === "User" ? "#e0f7fa" : "#e8f5e9",
                            padding: 10,
                            borderRadius: 6,
                            marginBottom: 8,
                            alignSelf: msg.user === "User" ? "flex-end" : "flex-start",
                            position: "relative",
                        }}
                        tabIndex={0}
                        onKeyDown={(e) => e.key === "c" && copyToClipboard(msg.text)}
                        onMouseEnter={(e) => (e.currentTarget.style.boxShadow = "0 0 6px rgba(0,0,0,0.1)")}
                        onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "none")}
                    >
                        <div style={{ fontWeight: 600 }}>{msg.user}</div>
                        <div>{msg.text}</div>
                        {msg.image && (
                            <img src={msg.image} alt="uploaded" style={{ maxWidth: 120, marginTop: 6 }} />
                        )}
                        <div style={{ fontSize: 12, color: "#777" }}>{msg.time}</div>
                        <button
                            onClick={() => copyToClipboard(msg.text)}
                            style={{
                                position: "absolute",
                                top: 6,
                                right: 6,
                                border: "none",
                                background: "#eee",
                                fontSize: 12,
                                padding: "2px 6px",
                                borderRadius: 4,
                                cursor: "pointer",
                            }}
                            title="Copy"
                        >
                            📋
                        </button>
                    </div>
                ))}
                {botTyping && (
                    <div style={{ fontStyle: "italic", color: "#0078d4", margin: "8px 0" }}>
                        Bot is typing...
                    </div>
                )}
            </div>
            <form
                onSubmit={(e) => {
                    e.preventDefault();
                    sendMessage();
                }}
                style={{ display: "flex", gap: 8, marginTop: 12 }}
            >
                <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Type a message..."
                    style={{
                        flex: 1,
                        padding: 8,
                        borderRadius: 6,
                        border: "1px solid #ccc",
                    }}
                />
                <input type="file" accept="image/*" onChange={handleImageUpload} />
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
                    Send
                </button>
            </form>
            {uploadImg && (
                <div style={{ marginTop: 8 }}>
                    <img src={uploadImg} alt="preview" style={{ maxWidth: 100 }} />
                </div>
            )}
            {toast && (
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
                    {toast}
                    <button
                        onClick={() => setToast("")}
                        style={{
                            background: "transparent",
                            border: "none",
                            color: "#fff",
                            marginLeft: 10,
                            cursor: "pointer",
                        }}
                    >
                        ✖
                    </button>
                </div>
            )}
        </div>
    );
}

export default Chatroom;
