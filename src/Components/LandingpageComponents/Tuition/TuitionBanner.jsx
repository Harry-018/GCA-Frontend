const TuitionBanner = ({
  description = "The tuition fees listed above represent the basic breakdown of the school's standard charges for each grade level. However, the total amount may vary depending on the student's selected payment option, additional services, and other applicable miscellaneous fees during enrollment. Parents and guardians are encouraged to review the complete assessment of fees provided by the school administration to ensure they are fully informed of the total amount payable. For further clarification regarding tuition costs, payment arrangements, or additional charges, please feel free to contact the school office for assistance.",
  backgroundImage = "/images/tuition-banner.jpg",
}) => {
  return (
    <div className="relative flex h-auto min-h-86 w-full flex-col overflow-hidden rounded-xl px-4 py-4 text-white min-72:min-h-72 sm:min-h-69 md:min-h-57.5 lg:min-h-46.25 xl:min-h-35 sm:px-10 sm:py-6">
      <div
        className="absolute -inset-2 bg-cover bg-center blur-sm"
        style={{
          backgroundImage:
            `linear-gradient(170deg, rgba(40,44,42,.4), rgba(28,30,29,.88)), url("${backgroundImage}")`,
        }}
      />

      <p className="relative text-xs leading-relaxed text-white/90 sm:text-sm">
        <span className="font-[PoppinsBold]">Disclaimer:</span> {description}
      </p>
    </div>
  );
};

export default TuitionBanner;
