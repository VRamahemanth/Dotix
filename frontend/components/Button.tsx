"use client";

interface ButtonProps {
  text: string;
  onClick?: () => void | Promise<void>;
  disabled?: boolean;
}

export default function Button({ text, onClick, disabled }: ButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        bg-blue-500 text-white px-4 py-2 rounded
        hover:bg-blue-600 disabled:bg-gray-400 disabled:cursor-not-allowed
      `}
    >
      {text}
    </button>
  );
}
