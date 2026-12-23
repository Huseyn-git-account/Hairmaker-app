"use client";

import { useState } from "react";
import { siteConfig } from "@/config";

export default function BookingForm() {
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [selectedServiceIndex, setSelectedServiceIndex] = useState(0);
  const [notes, setNotes] = useState("");

  const selectedService = siteConfig.services[selectedServiceIndex];

  const buildMessage = () => {
    return [
      "New Booking Request:",
      `Name: ${name || "-"}`,
      `Service: ${selectedService.title}`,
      `Price: ${selectedService.price}`,
      `Address: ${address || "-"}`,
      `Date: ${date || "-"}`,
      `Time: ${time || "-"}`,
      notes ? `Notes: ${notes}` : "",
    ]
      .filter(Boolean)
      .join("\n");
  };

  const handleSend = (platform: "whatsapp" | "telegram", e: React.FormEvent) => {
    e.preventDefault();
    const message = encodeURIComponent(buildMessage());

    if (platform === "whatsapp") {
      window.open(`https://wa.me/12673671117?text=${message}`, "_blank");
    } else {
      window.open(`https://t.me/gazabii?text=${message}`, "_blank");
    }
  };

  return (
    <section id="booking" className="py-20 px-4">
      <div className="max-w-xl mx-auto bg-white/80 backdrop-blur-sm border border-[#e8dfd3] rounded-3xl p-6 sm:p-8 shadow-sm">
        <div className="text-center mb-6">
          <p className="text-xs tracking-widest uppercase text-[#b89763] mb-2">
            Booking
          </p>
          <h2 className="text-3xl font-serif text-[#2c2520]">
            Book an appointment
          </h2>
          <p className="text-sm text-[#6b5e54] mt-2">
            Choose your treatment, date and address — your request will open in
            WhatsApp or Telegram.
          </p>
        </div>

        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-[#3d342d] mb-1">
              Your name
            </label>
            <input
              type="text"
              required
              placeholder="Anna"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl border border-[#dfd5c7] bg-[#faf7f2] px-4 py-2.5 text-sm outline-none focus:border-[#b89763]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-[#3d342d] mb-1">
              Treatment
            </label>
            <select
              value={selectedServiceIndex}
              onChange={(e) => setSelectedServiceIndex(Number(e.target.value))}
              className="w-full rounded-xl border border-[#dfd5c7] bg-[#faf7f2] px-4 py-2.5 text-sm outline-none focus:border-[#b89763]"
            >
              {siteConfig.services.map((service, index) => (
                <option key={service.title} value={index}>
                  {service.title} — {service.price} ({service.duration})
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center justify-between rounded-xl bg-[#f5efe6] px-4 py-3 text-sm">
            <span className="text-[#6b5e54]">Estimated price:</span>
            <span className="font-semibold text-[#2c2520]">
              {selectedService.price}
            </span>
          </div>

          <div>
            <label className="block text-sm font-medium text-[#3d342d] mb-1">
              Address / House
            </label>
            <input
              type="text"
              required
              placeholder="Street, building, apartment"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full rounded-xl border border-[#dfd5c7] bg-[#faf7f2] px-4 py-2.5 text-sm outline-none focus:border-[#b89763]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-[#3d342d] mb-1">
                Preferred day
              </label>
              <input
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full rounded-xl border border-[#dfd5c7] bg-[#faf7f2] px-4 py-2.5 text-sm outline-none focus:border-[#b89763]"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#3d342d] mb-1">
                Preferred time
              </label>
              <input
                type="time"
                required
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full rounded-xl border border-[#dfd5c7] bg-[#faf7f2] px-4 py-2.5 text-sm outline-none focus:border-[#b89763]"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-[#3d342d] mb-1">
              Hair length / notes (optional)
            </label>
            <textarea
              rows={2}
              placeholder="Long, bleached, thick..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full rounded-xl border border-[#dfd5c7] bg-[#faf7f2] px-4 py-2.5 text-sm outline-none focus:border-[#b89763]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <button
              type="submit"
              onClick={(e) => handleSend("whatsapp", e)}
              className="w-full rounded-full bg-[#2c2520] text-white py-3 text-sm font-medium hover:bg-[#3f362f] transition"
            >
              Send via WhatsApp
            </button>
            <button
              type="submit"
              onClick={(e) => handleSend("telegram", e)}
              className="w-full rounded-full border border-[#c8a97e] text-[#2c2520] py-3 text-sm font-medium hover:bg-[#f5efe6] transition"
            >
              Send via Telegram
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}