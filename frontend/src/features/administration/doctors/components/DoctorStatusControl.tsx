
"use client";

interface Props {
  active: boolean;
  loading?: boolean;
  onChange: (active: boolean) => Promise<void>;
}

export function DoctorStatusControl({
  active,
  loading = false,
  onChange,
}: Props) {
  async function handleChange() {
    const confirmed = window.confirm(
      active
        ? "Deactivate this doctor account?"
        : "Activate this doctor account?"
    );

    if (!confirmed) return;

    await onChange(!active);
  }

  return (
    <button
      type="button"
      disabled={loading}
      onClick={() => void handleChange()}
      className={`rounded-lg px-3 py-2 text-xs font-semibold disabled:opacity-50 ${
        active
          ? "bg-red-500/10 text-red-600"
          : "bg-emerald-500/10 text-emerald-600"
      }`}
    >
      {loading
        ? "Updating..."
        : active
          ? "Deactivate"
          : "Activate"}
    </button>
  );
}
