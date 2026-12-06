import React, { useState } from "react";

const ServiceRequestForm = ({ content, lang }) => {
  const { serviceForm, personalInfo } = content;
  const [clientName, setClientName] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [sector, setSector] = useState(serviceForm.sectors[0]);
  const [service, setService] = useState(serviceForm.services[0]);
  const [budget, setBudget] = useState(serviceForm.budgets[1]);
  const [notes, setNotes] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const message =
      lang === "ar"
        ? [
            `مرحباً أستاذة ريتاج، أرغب في طلب خدمة تسويقية:`,
            ``,
            `• *الاسم / الشركة:* ${clientName || "غير محدد"}`,
            `• *رقم التواصل:* ${clientPhone || "غير محدد"}`,
            `• *المجال:* ${sector}`,
            `• *الخدمة المطلوبة:* ${service}`,
            `• *الميزانية المتوقعة:* ${budget}`,
            notes.trim() ? `• *ملاحظات:* ${notes.trim()}` : null,
          ]
            .filter(Boolean)
            .join("\n")
        : [
            `Hello Retaj, I would like to inquire about a marketing campaign:`,
            ``,
            `• *Name / Brand:* ${clientName || "Not specified"}`,
            `• *Phone / WhatsApp:* ${clientPhone || "Not specified"}`,
            `• *Sector:* ${sector}`,
            `• *Service:* ${service}`,
            `• *Estimated Budget:* ${budget}`,
            notes.trim() ? `• *Notes:* ${notes.trim()}` : null,
          ]
            .filter(Boolean)
            .join("\n");

    const whatsappUrl = `https://wa.me/${personalInfo.whatsapp}?text=${encodeURIComponent(
      message
    )}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="request-service"
      className="py-8 sm:py-16 border-t border-[var(--border-color)] bg-[var(--bg-subtle)]/40"
    >
      <div className="max-w-4xl mx-auto px-3.5 sm:px-6">
        <div className="p-4 sm:p-10 rounded-2xl sm:rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)]">
          <div className="mb-5 sm:mb-8">
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.16em] text-[var(--accent-primary)]">
              {serviceForm.eyebrow}
            </span>
            <h2 className="font-display text-xl sm:text-3xl font-extrabold text-[var(--text-primary)] mt-1">
              {serviceForm.title}
            </h2>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1 leading-relaxed">
              {serviceForm.subtitle}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3.5 sm:space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
              <div>
                <label className="block text-xs font-bold text-[var(--text-primary)] mb-1.5">
                  {serviceForm.nameLabel}
                </label>
                <input
                  type="text"
                  required
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder={serviceForm.namePlaceholder}
                  className="w-full px-3.5 py-3 rounded-xl text-base sm:text-sm bg-[var(--bg-main)] border border-[var(--border-color)] text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-primary)] transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[var(--text-primary)] mb-1.5">
                  {serviceForm.phoneLabel}
                </label>
                <input
                  type="tel"
                  required
                  dir="ltr"
                  value={clientPhone}
                  onChange={(e) => setClientPhone(e.target.value)}
                  placeholder={serviceForm.phonePlaceholder}
                  className="w-full px-3.5 py-3 rounded-xl text-base sm:text-sm bg-[var(--bg-main)] border border-[var(--border-color)] text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-primary)] transition-colors text-start"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-4">
              <div>
                <label className="block text-xs font-bold text-[var(--text-primary)] mb-1.5">
                  {serviceForm.sectorLabel}
                </label>
                <select
                  value={sector}
                  onChange={(e) => setSector(e.target.value)}
                  className="w-full px-3.5 py-3 rounded-xl text-base sm:text-sm bg-[var(--bg-main)] border border-[var(--border-color)] text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-primary)] transition-colors"
                >
                  {serviceForm.sectors.map((item, idx) => (
                    <option key={idx} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[var(--text-primary)] mb-1.5">
                  {serviceForm.serviceLabel}
                </label>
                <select
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full px-3.5 py-3 rounded-xl text-base sm:text-sm bg-[var(--bg-main)] border border-[var(--border-color)] text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-primary)] transition-colors"
                >
                  {serviceForm.services.map((item, idx) => (
                    <option key={idx} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[var(--text-primary)] mb-1.5">
                  {serviceForm.budgetLabel}
                </label>
                <select
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="w-full px-3.5 py-3 rounded-xl text-base sm:text-sm bg-[var(--bg-main)] border border-[var(--border-color)] text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-primary)] transition-colors"
                >
                  {serviceForm.budgets.map((item, idx) => (
                    <option key={idx} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[var(--text-primary)] mb-1.5">
                {serviceForm.notesLabel}
              </label>
              <textarea
                rows="2"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={serviceForm.notesPlaceholder}
                className="w-full px-3.5 py-3 rounded-xl text-base sm:text-sm bg-[var(--bg-main)] border border-[var(--border-color)] text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-primary)] transition-colors resize-none"
              />
            </div>

            <div className="pt-1">
              <button
                type="submit"
                className="w-full sm:w-auto min-h-[48px] px-7 py-3.5 rounded-xl bg-[var(--accent-primary)] hover:bg-[var(--accent-hover)] text-white text-sm font-bold transition-colors cursor-pointer"
              >
                {serviceForm.submitBtn} ↗
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ServiceRequestForm;