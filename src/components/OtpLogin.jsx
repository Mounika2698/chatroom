import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";

const phoneSchema = z.object({
    countryCode: z.string().min(1, "Required"),
    phone: z.string().min(6).max(15).regex(/^\d+$/, "Digits only"),
});

const otpSchema = z.object({
    otp: z.string().length(6, "Enter 6 digits").regex(/^\d+$/, "Digits only"),
});

function OtpLogin() {
    const [codes, setCodes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [step, setStep] = useState("phone");
    const [otp, setOtp] = useState("");
    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(phoneSchema),
        defaultValues: { countryCode: "", phone: "" },
    });

    const {
        register: regOtp,
        handleSubmit: handleOtpSubmit,
        formState: { errors: otpErrs },
    } = useForm({
        resolver: zodResolver(otpSchema),
        defaultValues: { otp: "" },
    });

    useEffect(() => {
        fetch("https://restcountries.com/v3.1/all?fields=name,idd")
            .then((res) => res.json())
            .then((data) => {
                const list = data
                    .filter((c) => c.idd?.root)
                    .map((c) => {
                        const root = c.idd.root;
                        const suffix = c.idd.suffixes?.[0] || "";
                        return {
                            name: c.name.common,
                            code: root === "+1" ? root : `${root}${suffix}`,
                        };
                    })
                    .filter((c) => c.code.length > 1)
                    .sort((a, b) => a.name.localeCompare(b.name));
                setCodes(list);
                setLoading(false);
            });
    }, []);

    const onSend = (data) => {
        const generated = Math.floor(100000 + Math.random() * 900000).toString();
        setOtp(generated);
        setStep("otp");
        setTimeout(() => {
            alert(`Test OTP: ${generated}`);
        }, 500);
    };

    const onValidate = ({ otp: entered }) => {
        if (entered === otp) {
            alert("Verified. Click OK to continue.");
            navigate("/dashboard");
        } else {
            alert("OTP mismatch.");
        }
    };

    return (
        <div
            style={{
                maxWidth: 350,
                margin: "40px auto",
                padding: 24,
                borderRadius: 10,
                boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
                background: "#fff",
                fontFamily: "sans-serif",
            }}
        >
            <h3 style={{ textAlign: "center", marginBottom: 20 }}>Login via OTP</h3>
            {loading ? (
                <div style={{ textAlign: "center", padding: 24 }}>Loading countries...</div>
            ) : step === "phone" ? (
                <form onSubmit={handleSubmit(onSend)} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                    <select {...register("countryCode")} style={{ padding: 8, borderRadius: 6, border: "1px solid #ccc" }}>
                        <option value="">Country</option>
                        {codes.map((c) => (
                            <option key={c.code + c.name} value={c.code}>
                                {c.name} ({c.code})
                            </option>
                        ))}
                    </select>
                    {errors.countryCode && <span style={{ color: "red" }}>{errors.countryCode.message}</span>}

                    <input
                        {...register("phone")}
                        type="tel"
                        placeholder="Phone"
                        style={{ padding: 8, borderRadius: 6, border: "1px solid #ccc" }}
                        maxLength={15}
                    />
                    {errors.phone && <span style={{ color: "red" }}>{errors.phone.message}</span>}

                    <button
                        type="submit"
                        style={{
                            padding: 10,
                            borderRadius: 6,
                            border: "none",
                            background: "#0078d4",
                            color: "#fff",
                            fontWeight: 600,
                            cursor: "pointer",
                        }}
                    >
                        Send Code
                    </button>
                </form>
            ) : (
                <form onSubmit={handleOtpSubmit(onValidate)} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                    <input
                        {...regOtp("otp")}
                        type="text"
                        placeholder="Enter code"
                        style={{ padding: 8, borderRadius: 6, border: "1px solid #ccc" }}
                        maxLength={6}
                    />
                    {otpErrs.otp && <span style={{ color: "red" }}>{otpErrs.otp.message}</span>}

                    <button
                        type="submit"
                        style={{
                            padding: 10,
                            borderRadius: 6,
                            border: "none",
                            background: "#0078d4",
                            color: "#fff",
                            fontWeight: 600,
                            cursor: "pointer",
                        }}
                    >
                        Verify
                    </button>
                </form>
            )}
        </div>
    );
}

export default OtpLogin;
