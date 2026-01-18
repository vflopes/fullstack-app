import React, { type ChangeEventHandler, type FocusEventHandler } from "react";
import { Field, FieldLabel, FieldError } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Eye, EyeOff } from "lucide-react";

interface PasswordInputProps {
  showPassword: boolean;
  label: string;
  name?: string;
  placeholder?: string;
  invalid?: boolean;
  value?: string;
  onToggleShowPassword: () => void;
  onBlur?: FocusEventHandler<HTMLInputElement>;
  onChange?: ChangeEventHandler<HTMLInputElement>;
  autoComplete?: React.HTMLInputAutoCompleteAttribute;
  errors?: Array<{ message?: string } | undefined>;
  disabled?: boolean;
}

const PasswordInput: React.FC<PasswordInputProps> = ({
  showPassword,
  label,
  placeholder,
  name,
  invalid,
  value,
  onToggleShowPassword,
  onBlur,
  onChange,
  autoComplete = "off",
  errors,
  disabled = false,
}) => {
  return (
    <Field data-invalid={invalid}>
      <FieldLabel htmlFor={name}>{label}</FieldLabel>
      <div className="relative">
        <Input
          id={name}
          name={name}
          value={value}
          type={showPassword ? "text" : "password"}
          placeholder={placeholder}
          onBlur={onBlur}
          onChange={onChange}
          autoComplete={autoComplete}
          aria-invalid={invalid}
          disabled={disabled}
        />
        <Button
          className="absolute top-0 right-0 h-full px-3 hover:bg-transparent"
          onClick={() => onToggleShowPassword()}
          size="icon"
          type="button"
          variant="ghost"
          disabled={disabled}
        >
          {showPassword ? (
            <EyeOff className="h-4 w-4 text-muted-foreground" />
          ) : (
            <Eye className="h-4 w-4 text-muted-foreground" />
          )}
        </Button>
      </div>
      {invalid && <FieldError errors={errors} />}
    </Field>
  );
};

export default PasswordInput;
