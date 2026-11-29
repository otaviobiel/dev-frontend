interface ButtonProps {
  text: string;
  secondary?: boolean;
  type?: "button" | "submit";
  onClick?: () => void;
  disabled?: boolean;
}

export default function Button({
  text,
  secondary = false,
  type = "button",
  onClick,
  disabled = false,
}: ButtonProps) {
  return (
    <button
      className={secondary ? "btn btn-secondary" : "btn btn-primary"}
      type={type}
      onClick={onClick}
      disabled={disabled}
    >
      {text}
    </button>
  );
}
