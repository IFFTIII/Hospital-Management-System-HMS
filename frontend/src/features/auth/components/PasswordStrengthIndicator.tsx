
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

  const strengthDescription =
    strength === "Weak"
      ? "Add more requirements to strengthen your password."
      : strength === "Fair"
        ? "You're getting there. Complete the remaining requirements."
        : "Your password meets all security requirements.";

  return (
    <div
      className="relative overflow-hidden rounded-2xl border border-(--border) bg-(--surface-secondary) p-4 shadow-[0_8px_24px_rgba(104,38,61,0.045),inset_0_1px_0_rgba(255,255,255,0.2)] motion-safe:animate-[fade-in_350ms_ease-out_both]"
      aria-live="polite"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 size-28 rounded-full bg-(--secondary)/8 blur-3xl"
      />

      <div className="relative space-y-4">
        {/* Strength heading */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <div className="flex size-8 items-center justify-center rounded-lg border border-(--secondary)/15 bg-(--secondary)/10 text-(--secondary)">
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                fill="none"
                className="size-4"
              >
                <path
                  d="M10 2.5 16 5v4.5c0 3.7-2.5 6.5-6 8-3.5-1.5-6-4.3-6-8V5l6-2.5Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
                <path
                  d="m7.5 10 1.7 1.7 3.5-3.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <p className="text-xs font-bold text-(--foreground)">
              Password strength
            </p>
          </div>

          <span
            className={`inline-flex items-center gap-1.5 rounded-full border border-current/15 bg-(--background)/60 px-3 py-1 text-xs font-bold ${strengthColor}`}
          >
            <span className="size-1.5 rounded-full bg-current" />
            {strength}
          </span>
        </div>

        {/* Animated strength meter */}
        <div
          className="flex gap-1.5"
          role="meter"
          aria-label="Password strength"
          aria-valuemin={0}
          aria-valuemax={5}
          aria-valuenow={passedRequirements}
          aria-valuetext={`${strength}: ${passedRequirements} of 5 requirements met`}
        >
          {requirements.map((requirement, index) => (
            <div
              key={requirement.label}
              aria-hidden="true"
              className="h-2 flex-1 overflow-hidden rounded-full bg-(--border)"
            >
              <div
                className={`h-full rounded-full transition-all duration-500 ease-out ${
                  index < passedRequirements
                    ? `${barColor} shadow-[0_0_10px_rgba(125,147,107,0.2)]`
                    : "w-0"
                }`}
                style={{
                  width:
                    index < passedRequirements ? "100%" : "0%",
                  transitionDelay: `${index * 45}ms`,
                }}
              />
            </div>
          ))}
        </div>

        <p className="text-xs leading-5 text-(--muted)">
          {strengthDescription}
        </p>

        {/* Requirements */}
        <div className="border-t border-(--border) pt-3">
          <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.12em] text-(--muted)">
            Security requirements
          </p>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {requirements.map((requirement, index) => {
              const passed = requirement.test(password);

              return (
                <div
                  key={requirement.label}
                  className="flex items-center gap-2 motion-safe:animate-[fade-in_300ms_ease-out_both]"
                  style={{
                    animationDelay: `${index * 45}ms`,
                  }}
                >
                  <span
                    aria-hidden="true"
                    className={`flex size-5 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                      passed
                        ? "border-(--secondary)/25 bg-(--secondary)/15 text-(--secondary) shadow-[0_0_10px_rgba(125,147,107,0.08)]"
                        : "border-(--border) bg-(--background)/60 text-(--muted)"
                    }`}
                  >
                    {passed ? (
                      <svg
                        viewBox="0 0 16 16"
                        fill="none"
                        className="size-3"
                      >
                        <path
                          d="m3.5 8 3 3 6-6"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    ) : (
                      <span className="size-1 rounded-full bg-current" />
                    )}
                  </span>

                  <span
                    className={`text-xs transition-colors duration-200 ${
                      passed
                        ? "font-medium text-(--foreground)"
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
      </div>
    </div>
  );
}
