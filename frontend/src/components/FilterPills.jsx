/** A row of buttons that filter or switch the content below them. */
export const FilterPills = ({ label, options, value, onChange }) => (
  <div role="group" aria-label={label} className="flex flex-wrap gap-2">
    {options.map((option) => {
      const active = option.id === value;
      return (
        <button
          key={option.id}
          type="button"
          aria-pressed={active}
          onClick={() => onChange(option.id)}
          className={`min-h-[44px] rounded-full border px-5 text-sm font-semibold transition-colors ${
            active
              ? "border-brand-tealDark bg-brand-tealDark text-white"
              : "border-brand-teal/30 bg-white text-brand-ink hover:border-brand-tealDark"
          }`}
        >
          {option.label}
        </button>
      );
    })}
  </div>
);
