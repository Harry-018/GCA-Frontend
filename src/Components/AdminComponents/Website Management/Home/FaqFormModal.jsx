import React, { useRef, useState } from "react";
import { LoaderCircle } from "lucide-react";
import { FAQ_LANDING_PAGE_LINKS } from "../../../../lib/faqLinks.js";

const getInitialForm = (faq) => ({
  question: faq?.question || "",
  answer: faq?.answer || "",
  display_order: faq?.display_order ?? 0,
  faq_status: faq?.faq_status || "active",
});

const FaqFormModal = ({
  isOpen,
  onClose,
  onSubmit,
  faq = null,
  loading = false,
}) => {
  const [form, setForm] = useState(() => getInitialForm(faq));
  const [linkPath, setLinkPath] = useState("");
  const answerRef = useRef(null);
  const caretRef = useRef(null);

  if (!isOpen) return null;

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleInsertLink = () => {
    const selected = FAQ_LANDING_PAGE_LINKS.find(
      (link) => link.path === linkPath,
    );

    if (!selected) return;

    const textarea = answerRef.current;
    const selection = caretRef.current ?? {
      start: form.answer.length,
      end: form.answer.length,
    };
    const { start, end } = selection;
    const needsSpace = start > 0 && !/\s/.test(form.answer[start - 1]);
    const inserted = `${needsSpace ? " " : ""}[${selected.label}](${selected.path})`;
    const nextAnswer = `${form.answer.slice(0, start)}${inserted}${form.answer.slice(end)}`;
    const nextCaret = start + inserted.length;

    setForm((previous) => ({ ...previous, answer: nextAnswer }));
    setLinkPath("");
    caretRef.current = { start: nextCaret, end: nextCaret };

    requestAnimationFrame(() => {
      textarea?.focus();
      textarea?.setSelectionRange(nextCaret, nextCaret);
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    await onSubmit({
      ...form,
      display_order: Number(form.display_order),
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 px-4">
      <div className="w-full max-w-lg rounded-2xl border border-parent-accent/15 bg-bone p-5 shadow-md sm:p-6">
        <div className="mb-5">
          <h2 className="text-sm font-[PoppinsBold] text-parent-green sm:text-base">
            {faq ? "Edit FAQ" : "Add FAQ"}
          </h2>

          <p className="mt-1 text-[9px] text-gray-500 sm:text-xs">
            {faq
              ? "Update the FAQ information."
              : "Add a new FAQ to the landing page."}
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div>
              <label className="text-[9px] text-gray-600 sm:text-xs">
                Question:
              </label>

              <input
                type="text"
                name="question"
                value={form.question}
                onChange={handleChange}
                placeholder="Enter the question"
                required
                maxLength={225}
                className="mt-1 w-full rounded-lg border border-parent-accent/25 bg-bone px-3 py-2 text-[9px] text-gray-600 outline-none transition placeholder:text-gray-400 focus:border-parent-green sm:text-xs"
              />
            </div>

            <div>
              <label className="text-[9px] text-gray-600 sm:text-xs">
                Answer:
              </label>

              <textarea
                ref={answerRef}
                name="answer"
                value={form.answer}
                onChange={handleChange}
                onSelect={(event) => {
                  caretRef.current = {
                    start: event.target.selectionStart,
                    end: event.target.selectionEnd,
                  };
                }}
                placeholder="Enter the answer"
                required
                rows={5}
                className="mt-1 w-full resize-none rounded-lg border border-parent-accent/25 bg-bone px-3 py-2 text-[9px] leading-relaxed text-gray-600 outline-none transition placeholder:text-gray-400 focus:border-parent-green sm:text-xs"
              />

              <div className="mt-2 flex flex-col gap-2 rounded-lg bg-parent-pale/40 p-3 sm:flex-row sm:items-end">
                <div className="min-w-0 flex-1">
                  <label
                    htmlFor="faq-link-page"
                    className="text-[9px] text-gray-600 sm:text-xs"
                  >
                    Add link to landing page:
                  </label>

                  <select
                    id="faq-link-page"
                    value={linkPath}
                    onChange={(event) => setLinkPath(event.target.value)}
                    className="mt-1 h-8 w-full cursor-pointer rounded-lg border border-parent-accent/25 bg-bone px-3 text-[9px] text-gray-600 sm:text-xs"
                  >
                    <option value="">Select a page</option>
                    {FAQ_LANDING_PAGE_LINKS.map((link) => (
                      <option key={link.path} value={link.path}>
                        {link.label}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="button"
                  onClick={handleInsertLink}
                  disabled={!linkPath}
                  className="h-8 shrink-0 rounded-full bg-parent-green px-4 text-[9px] text-white transition hover:bg-parent-accent disabled:cursor-not-allowed disabled:opacity-50 sm:text-xs"
                >
                  Insert link
                </button>
              </div>

              <p className="mt-1 text-[9px] text-gray-500 sm:text-xs">
                The link is inserted where your cursor is in the answer.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="text-[9px] text-gray-600 sm:text-xs">
                  Display order:
                </label>

                <input
                  type="number"
                  name="display_order"
                  value={form.display_order}
                  onChange={handleChange}
                  min={0}
                  required
                  className="mt-1 w-full rounded-lg border border-parent-accent/25 bg-bone px-3 py-2 text-[9px] text-gray-600 outline-none transition focus:border-parent-green sm:text-xs"
                />
              </div>

              <div>
                <label className="text-[9px] text-gray-600 sm:text-xs">
                  Status:
                </label>

                <select
                  name="faq_status"
                  value={form.faq_status}
                  onChange={handleChange}
                  className="mt-1 h-[34px] w-full cursor-pointer rounded-lg border border-parent-accent/25 bg-bone px-3 py-2 text-[9px] text-gray-600 outline-none transition focus:border-parent-green sm:text-xs"
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>
            </div>
          </div>

          <div className="mt-6 flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="flex-1 rounded-full border border-parent-accent/25 px-4 py-2 text-[9px] text-gray-600 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-50 sm:text-xs"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="flex-1 rounded-full bg-parent-green px-4 py-2 text-[9px] text-white transition hover:bg-parent-accent disabled:cursor-not-allowed disabled:opacity-50 sm:text-xs"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <LoaderCircle size={14} className="animate-spin" />
                  {faq ? "Saving..." : "Adding..."}
                </span>
              ) : faq ? (
                "Save Changes"
              ) : (
                "Add FAQ"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default FaqFormModal;
