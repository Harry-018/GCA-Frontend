const TransportationBanner = ({
  description = "The transportation rates listed above represent the basic fees for the school's standard routes. However, the final transportation cost may vary depending on the student's exact pickup location, distance, and van availability. Parents and guardians are encouraged to coordinate with the school administration to confirm the appropriate route, schedule, and total transportation fee. For further clarification regarding transportation services, pickup arrangements, or additional charges, please feel free to contact the school office for assistance.",
  backgroundImage = "/image/sb1.webp",
}) => {
  return (
    <div className="relative flex h-auto min-h-86 w-full flex-col overflow-hidden rounded-xl px-4 py-4 text-bone min-72:min-h-72 sm:min-h69 md:min-h-57.5 lg:min-h-46.25 xl:min-h-35 sm:px-10 sm:py-6">
      <div
        className="absolute -inset-2 bg-cover bg-center blur-sm"
        style={{
          backgroundImage:
            `linear-gradient(170deg, rgba(40,44,42,.4), rgba(28,30,29,.88)), url('${backgroundImage}')`,
        }}
      />

      <p className="relative text-xs leading-relaxed text-bone/90 sm:text-sm">
        <span className="font-[PoppinsBold]">Note:</span> {description}
      </p>
    </div>
  );
};

export default TransportationBanner;
