const ChildrenActivityCard = ({
  index = 0,
  title,
  description,
  image,
  onEdit,
  onRemove,
}) => {
  return (
    <div className="group relative flex h-64 w-full flex-col overflow-hidden rounded-2xl border border-parent-accent/25 bg-bone shadow-[0_8px_20px_rgba(47,107,69,0.12)] transition-all duration-300 hover:-translate-y-1 hover:border-parent-green hover:shadow-[0_14px_28px_rgba(47,107,69,0.18)]">
      <div className="relative h-32 shrink-0 overflow-hidden">
        <img
          src={image}
          alt={title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />

        <span className="absolute bottom-2 left-2 rounded-full bg-parent-green/85 px-2 py-0.5 font-[PoppinsBold] text-[8px] uppercase tracking-wider text-white">
          Activity {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <div className="flex min-h-0 flex-1 flex-col p-3">
        <h3 className="truncate font-[PoppinsBold] text-xs leading-tight text-parent-green sm:text-sm">
          {title}
        </h3>

        <p className="mt-1 line-clamp-2 font-[Poppins] text-[10px] leading-relaxed text-parent-green/80 sm:text-xs">
          {description}
        </p>

        <div className="mt-auto flex items-center gap-2 pt-2">
          <button
            type="button"
            onClick={onEdit}
            className="flex-1 rounded-full border border-parent-accent/25 px-3 py-1.5 font-[Poppins] text-[10px] text-parent-green transition hover:bg-parent-pale sm:text-xs"
          >
            Edit
          </button>

          <button
            type="button"
            onClick={onRemove}
            className="flex-1 rounded-full bg-reject/10 px-3 py-1.5 font-[Poppins] text-[10px] text-reject transition hover:bg-reject/20 sm:text-xs"
          >
            Remove
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChildrenActivityCard;
