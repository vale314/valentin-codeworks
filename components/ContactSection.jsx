import { useState } from "react";

export default function ContactSection() {
  const [status, setStatus] = useState("idle"); // idle | sending | ok | error

  async function onSubmit(e) {
    e.preventDefault();

    const form = e.currentTarget; // ✅ AGREGADO: referencia estable al form
    setStatus("sending");

    const fd = new FormData(form); // ✅ MODIFICADO: usar 'form' en lugar de e.currentTarget
    const payload = {
      name: fd.get("name") || "",
      email: fd.get("email") || "",
      message: fd.get("message") || "",
      _hp: fd.get("_hp") || "", // honeypot
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      console.log("API response:", data); // 🔎 OPCIONAL: para depurar

      // ✅ MODIFICADO: condición más flexible
      if (res.ok && (data?.ok === true || data?.success === true || data?.id)) {
        form.reset(); // ✅ MODIFICADO: usar la ref 'form', no e.currentTarget
        setStatus("ok");
      } else {
        setStatus("error");
      }
    } catch (err) {
      console.error("Submit error:", err); // 🔎 OPCIONAL
      setStatus("error");
    }
  }

  return (
    <section className="relative flex flex-col py-[70px] bg-[#4DF687] text-[#0E2E28]">
      <div className="container mx-auto px-6">
        <div>
          <h2 className="text-[3.5rem] font-normal">Let's get</h2>
        </div>
      </div>

      {/* Formulario */}
      <div className="container mx-auto px-6 py-8">
        <form
          onSubmit={onSubmit}
          className="max-w-5xl mx-auto mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4 text-[#0E1E2E]"
        >
          {/* Honeypot (oculto) */}
          <input
            type="text"
            name="_hp"
            className="hidden"
            tabIndex={-1}
            autoComplete="off"
          />

          {/* Name */}
          <input
            type="text"
            name="name"
            placeholder="Name"
            required
            className="bg-white border border-white rounded-md px-6 h-[60px] font-medium text-base w-full"
          />

          {/* Message */}
          <textarea
            name="message"
            placeholder="Message"
            required
            className="bg-white border border-white rounded-md px-6 py-5 font-medium text-base w-full min-h-[230px] resize-none sm:row-span-2"
          />

          {/* Email */}
          <input
            type="email"
            name="email"
            placeholder="E-mail"
            required
            className="bg-white border border-white rounded-md px-6 h-[60px] font-medium text-base w-full"
          />

          {/* Botón */}
          <button
            type="submit"
            disabled={status === "sending"}
            className="sm:col-span-2 bg-[#0E1E2E] text-white font-medium h-[60px] rounded-md disabled:opacity-60"
          >
            {status === "sending" ? "Sending..." : "Send message"}
          </button>
        </form>

        {/* Mensajes de estado */}
        {status === "ok" && (
          <p className="mt-4 text-[#0E1E2E] font-bold text-[1.25rem]">
            Thanks! We’ll get back to you shortly.
          </p>
        )}

        {status === "error" && (
          <p className="mt-4 text-red-700 font-bold text-[1.25rem]">
            Something went wrong. Please try again.
          </p>
        )}
      </div>

      {/* Texto final */}
      <div className="container mx-auto px-6 text-right mt-10">
        <h2 className="text-[3.5rem] font-normal">connected</h2>
      </div>
    </section>
  );
}
