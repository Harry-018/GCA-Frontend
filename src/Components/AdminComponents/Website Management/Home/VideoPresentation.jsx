const VideoPresentation = ({ videoTitle = "", videoSrc, onEdit }) => {
  return (
    <section className="relative h-full w-full overflow-hidden rounded-2xl bg-egg border border-parent-accent/30 shadow-[0_8px_20px_rgba(47,107,69,0.12)]">
      <button
        type="button"
        onClick={onEdit}
        className="absolute right-4 top-4 z-30 rounded-xl bg-parent-green px-4 py-2 text-xs font-[PoppinsBold] text-white transition hover:bg-parent-accent"
      >
        Edit video
      </button>

      <div className="flex h-full w-full flex-col">
        <div className="flex flex-col px-4 pb-6 pt-12 sm:px-5 sm:pb-7 sm:pt-14 lg:px-6">
          <span className="font-[PoppinsBold] text-xs uppercase tracking-[0.25em] text-parent-green/75 sm:text-sm sm:tracking-[0.35em]">Video Presentation</span>
          <h2 className="mt-2 max-w-2xl font-[SuperJoyful] text-3xl leading-[1.05] text-parent-green sm:mt-3 sm:text-4xl">
            {videoTitle || "School Video"}
          </h2>
          <p className="mt-4 max-w-xl font-[Poppins] text-sm leading-relaxed text-egg-dark/75 sm:text-base">
            Showcase your school&apos;s story and values through this featured video on the homepage.
          </p>
        </div>

        <div className="p-4 sm:p-6">
          <div className="mx-auto w-full max-w-4xl overflow-hidden rounded-2xl">
            <video controls className="aspect-video w-full object-contain" src={videoSrc}>
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoPresentation;
