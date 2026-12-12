"use client";

import emailjs from "@emailjs/browser";
import { useEffect, useState } from "react";

const inputStyles =
  "bg-transparent border-b border-white/20 py-3 outline-none focus:border-white transition-colors duration-200 placeholder:text-gray-500";
type Status = "idle" | "sending" | "success" | "error";

export default function FreelanceForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");

    try {
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        {
          name: name.trim(),
          email: email.trim(),
          message: `[Freelance inquiry]\n\n${message.trim()}`,
        },
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!,
      );
      setStatus("success");
      setName("");
      setEmail("");
      setMessage("");
    } catch (err) {
      console.error("EmailJS error:", err);
      setStatus("error");
    }
  };

  useEffect(() => {
    if (status !== "success" && status !== "error") return;

    const timer = setTimeout(() => setStatus("idle"), 3000);
    return () => clearTimeout(timer);
  }, [status]);

  return (
    <>
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className={inputStyles}
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className={inputStyles}
        />
        <textarea
          placeholder="What do you want built, and by when?"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
          rows={5}
          className={`${inputStyles} resize-none`}
        />
        {status === "success" ? (
          <p
            role="status"
            className="w-full h-12 flex justify-center items-center text-green-400 text-md"
          >
            Message sent! I’ll get back to you soon.
          </p>
        ) : status === "error" ? (
          <p
            role="status"
            className="w-full h-12 flex justify-center items-center text-red-400 text-md"
          >
            Something went wrong. Please try again.
          </p>
        ) : (
          <button
            type="submit"
            disabled={status === "sending"}
            className="w-full h-12 text-md rounded-sm border border-white/20 px-6 bg-gray-400 hover:bg-white text-black transition-all duration-200 disabled:opacity-50"
          >
            {status === "sending" ? "Sending..." : "Send"}
          </button>
        )}
      </form>
    </>
  );
}
