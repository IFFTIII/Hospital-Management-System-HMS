
interface PasswordStrengthIndicatorProps {
  password: string;
}

const requirements = [
  {
    label: "At least 8 characters",
    test: (password: string) => password.length >= 8,
  },
  {
    label: "One lowercase letter",
    test: (password: string) => /[a-z]/.test(password),
  },
  {
    label: "One uppercase letter",
    test: (password: string) => /[A-Z]/.test(password),
  },
  {
    label: "One number",
    test: (password: string) => /\d/.test(password),
  },
  {
    label: "One special character",
    test: (password: string) => /[^A-Za-z0-9]/.test(password),
  },
];

export function PasswordStrengthIndicator({
  password,
}: PasswordStrengthIndicatorProps) {
  if (!password) {
    return null;
  }

  const passedRequirements = requirements.filter((requirement) =>
    requirement.test(password),
  ).length;

  const strength =
    passedRequirements <= 2
      ? "Weak"
      : passedRequirements <= 4
        ? "Fair"
        : "Strong";

  const strengthColor =
    strength === "Weak"
      ? "text-(--danger)"
      : strength === "Fair"
        ? "text-amber-600 dark:text-amber-400"
        : "text-(--secondary)";

  const barColor =
    strength === "Weak"
      ? "bg-(--danger)"
      : strength === "Fair"
        ? "bg-amber-500"
        : "bg-(--secondary)";

  return (
    <div
      className="space-y-3 rounded-xl border border-(--border) bg-(--surface-secondary) px-4 py-3"
      aria-live="polite"
    >
      <div className="flex items-center justify-between gap-3">
        <p className="text-xs font-semibold text-(--foreground)">
          Password strength
        </p>

        <p className={`text-xs font-bold ${strengthColor}`}>
          {strength}
        </p>
      </div>

      <div className="flex gap-1.5" aria-hidden="true">
        {requirements.map((requirement, index) => (
          <div
            key={requirement.label}
            className={`h-1.5 flex-1 rounded-full ${
              index < passedRequirements
                ? barColor
                : "bg-(--border)"
            }`}
          />
        ))}
      </div>

      <div className="space-y-2">
        {requirements.map((requirement) => {
          const passed = requirement.test(password);

          return (
            <div
              key={requirement.label}
              className="flex items-center gap-2"
            >
              <span
                aria-hidden="true"
                className={`flex size-4 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${
                  passed
                    ? "bg-(--secondary)/15 text-(--secondary)"
                    : "bg-(--border) text-(--muted)"
                }`}
              >
                {passed ? "✓" : "•"}
              </span>

              <span
                className={`text-xs ${
                  passed
                    ? "text-(--foreground)"
                    : "text-(--muted)"
                }`}
              >
                {requirement.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
