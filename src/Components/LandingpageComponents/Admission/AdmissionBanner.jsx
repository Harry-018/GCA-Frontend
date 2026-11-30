const AdmissionBanner = ({
  description = "Note: Admission requirements and procedures may vary depending on the student's grade level and enrollment status. Parents and guardians are encouraged to carefully review and prepare all necessary documents before the scheduled submission date to ensure a smooth enrollment process. Please make sure that all required documents are complete and submitted within the given schedule. For further assistance, verification, or clarification regarding admission requirements and procedures, kindly visit the school on your selected schedule and coordinate with the school office. Thank you!",
  backgroundImage = "/image/app2.webp",
}) => {
  return (
    <div className="relative flex min-h-44 w-full flex-col justify-between overflow-hidden rounded-xl px-4 py-4 text-white sm:min-h-48 sm:px-10 sm:py-6 md:min-h-56">
      <div
        className="absolute -inset-2 bg-cover bg-center blur-sm"
        style={{
          backgroundImage: `linear-gradient(170deg, rgba(40,44,42,.4), rgba(28,30,29,.88)), url('${backgroundImage}')`,
        }}
      />

      <p className="relative text-[9px] leading-relaxed text-white/90 md:text-sm">
        <span className="font-[PoppinsBold]">Note:</span> {description}
      </p>
    </div>
  );
};

export default AdmissionBanner;
