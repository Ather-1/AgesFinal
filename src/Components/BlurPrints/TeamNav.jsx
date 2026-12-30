const TeamNav = ({item, isActive = false, onClick,}) => {
  const { image, name, role } = item;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={isActive}
      className={`relative w-full flex items-stretch text-left border-b border-amberr transition-opacity cursor-pointer ${
        isActive ? "opacity-100" : "opacity-65 hover:opacity-100"
      }`}
    >
      {/* Left Thumbnail */}
      <div className="w-20 sm:w-23 shrink-0 aspect-4/4.5 overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover object-top grayscale"
        />
      </div>

      {/* Name & Role */}
      <div className="flex-1 min-w-0 px-4 py-3 flex flex-col justify-center gap-1">
        <h4 className="text-sm sm:text-base font-bold truncate">{name}</h4>
        <p className="text-xs sm:text-sm opacity-75 line-clamp-2">{role}</p>
      </div>

      {/* Active Right-Edge Accent Bar */}
      {isActive && (
        <span
          aria-hidden="true"
          className="w-2 shrink-0 bg-amberr border border-amberr"
        />
      )}
    </button>
  );
};

export default TeamNav;