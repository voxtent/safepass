export function ColoredPassword({ password }: { password: string }) {
  if (!password) {
    return <span className="opacity-30">Select options</span>;
  }

  return (
    <>
      {password.split("").map((char, i) => {
        let colorClass = "text-[#E8F5E9]";
        if (/[A-Z]/.test(char)) colorClass = "text-[#A5D6A7]";
        else if (/[0-9]/.test(char)) colorClass = "text-[#FFD54F]";
        else if (/[!@#$%^&*]/.test(char)) colorClass = "text-[#B8653F]";
        else if (char === "-" || char === "." || char === "_") colorClass = "text-[#8B9B90]";

        return (
          <span key={`${char}-${i}`} className={colorClass}>
            {char}
          </span>
        );
      })}
    </>
  );
}

export function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
}
