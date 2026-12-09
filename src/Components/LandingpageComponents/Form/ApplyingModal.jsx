import React, { useEffect, useState } from "react";
import {
  ArrowLeft,
  CheckCircle2,
  Clock3,
  GraduationCap,
  Mail,
} from "lucide-react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";

const REDIRECT_SECONDS = 10;
const EMAIL_VISIBLE_MS = REDIRECT_SECONDS * 1000;

const ApplyingModal = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [displayEmail, setDisplayEmail] = useState(
    () => location.state?.email ?? "",
  );
  const [secondsLeft, setSecondsLeft] = useState(REDIRECT_SECONDS);

  useEffect(() => {
    const interval = setInterval(() => {
      setSecondsLeft((current) => (current > 0 ? current - 1 : 0));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (secondsLeft > 0) return;

    navigate("/", { replace: true });
  }, [navigate, secondsLeft]);

  useEffect(() => {
    if (!displayEmail) return undefined;

    const timeout = setTimeout(() => setDisplayEmail(""), EMAIL_VISIBLE_MS);

    return () => clearTimeout(timeout);
  }, [displayEmail]);

  return (
    <div className="relative flex min-h-dvh items-center justify-center overflow-hidden bg-egg px-4 py-10 font-[Poppins] sm:px-6">
      {/* Decorative background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-parent-mint/30 blur-3xl" />
        <div className="absolute -right-20 -bottom-28 h-80 w-80 rounded-full bg-parent-pale/70 blur-3xl" />
        <div className="absolute top-1/3 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-parent-accent/5 blur-3xl" />
      </div>

      <main className="relative w-full max-w-xl overflow-hidden rounded-3xl border border-parent-accent/15 bg-bone shadow-xl ring-1 ring-parent-accent/10">
        <div className="h-1.5 w-full bg-linear-to-r from-parent-green via-parent-accent to-parent-mint" />

        <div className="flex flex-col items-center px-6 py-10 text-center sm:px-12 sm:py-14">
          <div className="flex items-center gap-2 text-[10px] font-[PoppinsBold] tracking-[0.2em] text-parent-accent uppercase sm:text-2xs">
            <GraduationCap className="h-4 w-4" />
            Grace Christian Academy
          </div>

          <div className="relative mt-7">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-parent-green text-parent-mint shadow-lg ring-8 ring-parent-pale/60 sm:h-24 sm:w-24">
              <Mail className="h-9 w-9 sm:h-11 sm:w-11" strokeWidth={1.8} />
            </div>

            <span className="absolute -right-1 -bottom-1 flex h-8 w-8 items-center justify-center rounded-full border-4 border-bone bg-parent-accent text-white shadow-sm">
              <CheckCircle2 className="h-4 w-4" />
            </span>
          </div>

          <span className="mt-6 inline-flex items-center gap-1.5 rounded-full border border-parent-accent/20 bg-parent-pale/50 px-3 py-1 text-[10px] font-[PoppinsBold] tracking-widest text-parent-green uppercase sm:text-2xs">
            Application received
          </span>

          <h1 className="mt-4 text-xl leading-tight font-[PoppinsBold] text-parent-green sm:text-3xl">
            Thank you for applying!
          </h1>

          <p className="mt-3 max-w-md text-xs leading-relaxed text-egg-dark/70 sm:text-sm">
            Your application has been successfully submitted. Please wait{" "}
            <span className="font-[PoppinsBold] text-parent-green">
              3–4 working days
            </span>{" "}
            for the result, which will be sent to the email address you
            provided.
          </p>

          <div className="mt-7 grid w-full gap-3 sm:grid-cols-2">
            <div className="flex items-start gap-3 rounded-2xl border border-parent-accent/15 bg-white/70 p-3 text-left">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-parent-pale/60 text-parent-green">
                <Clock3 className="h-4 w-4" />
              </span>

              <div>
                <p className="text-[10px] font-[PoppinsBold] tracking-wide text-parent-accent uppercase">
                  Processing time
                </p>
                <p className="mt-0.5 text-xs text-egg-dark/70">
                  3–4 working days
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-2xl border border-parent-accent/15 bg-white/70 p-3 text-left">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-parent-pale/60 text-parent-green">
                <Mail className="h-4 w-4" />
              </span>

              <div>
                <p className="text-[10px] font-[PoppinsBold] tracking-wide text-parent-accent uppercase">
                  Result sent to
                </p>
                <p
                  className={`mt-0.5 break-all text-xs ${
                    displayEmail
                      ? "font-[PoppinsBold] text-parent-green"
                      : "text-egg-dark/70"
                  }`}
                >
                  {displayEmail || "Your registered email"}
                </p>
              </div>
            </div>
          </div>

          <NavLink
            to="/"
            className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-parent-green px-8 py-3 text-xs font-[PoppinsBold] text-white shadow-sm transition hover:bg-parent-accent focus-visible:ring-2 focus-visible:ring-parent-green focus-visible:ring-offset-2 focus-visible:outline-none sm:text-sm"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home Page
            <span aria-live="polite" className="tabular-nums">
              ({secondsLeft}s)
            </span>
          </NavLink>

          <p className="mt-5 text-[10px] text-egg-dark/50 sm:text-xs">
            Need help? Please contact the school office.
          </p>
        </div>
      </main>
    </div>
  );
};

export default ApplyingModal;
