import { Controller, useFormContext } from "react-hook-form";

export type TInputProps = {
  name: string;
  type: string;
  placeholder?: string;
  className?: string;
  required?: boolean;
};

const Input = ({
  name,
  type = "text",
  placeholder,
  className = "",
  required = false,
}: TInputProps) => {
  const { control } = useFormContext();
  const defaultClassName =
    "w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500";
  return (
    <Controller
      control={control}
      name={name}
      render={({ field }) => (
        <input
          {...field}
          value={field.value ?? ""}
          type={type}
          placeholder={placeholder}
          className={`${defaultClassName} ${className}`}
          required={required}
        />
      )}
    />
  );
};

export default Input;
