import React from "react";
import schoolLogo from "../../../assets/logowbg.png";

const WebsiteInformation = ({
  logo = schoolLogo,
  schoolName = "Grace Christian Academy",
  onEdit,
}) => {
  return (
    <section className="shrink-0 overflow-hidden rounded-2xl bg-bone p-4 shadow-sm ring-1 ring-parent-accent/10 sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <span className="font-[PoppinsBold] text-xs uppercase tracking-[0.2em] text-parent-green/70 sm:text-xs sm:tracking-[0.25em]">
            Website Information
          </span>
          <h2 className="mt-3 max-w-md wrap-break-words font-[SuperJoyful] text-2xl leading-tight text-parent-green xs:text-3xl sm:text-4xl">
            School Identity
          </h2>
        </div>
        <button
          type="button"
          onClick={onEdit}
          className="shrink-0 rounded-xl bg-parent-green px-4 py-2 text-xs font-[PoppinsBold] text-white transition hover:bg-parent-accent"
        >
          Edit
        </button>
      </div>

      <div className="mt-8 flex flex-col gap-4">
        <div className="flex items-center gap-4 rounded-2xl bg-bone p-4 ring-1 ring-parent-green/20">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2x p-2">
            <img src={logo} alt="School Logo" className="h-full w-full object-contain" />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-[PoppinsBold] uppercase tracking-wide text-parent-green">School Logo</p>
            <p className="mt-1 text-sm text-parent-green">Displayed across the website and portal</p>
          </div>
        </div>

        <div className="rounded-2xl bg-bone p-4 ring-1 ring-parent-green/20">
          <p className="text-xs font-[PoppinsBold] uppercase tracking-wide text-parent-green">School Name</p>
          <p className="mt-1 font-[PoppinsBold] text-base text-parent-green sm:text-lg">{schoolName}</p>
        </div>
      </div>
    </section>
  );
};

export default WebsiteInformation;