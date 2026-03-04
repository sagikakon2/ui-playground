import { useState, type ReactNode } from "react";
import { motion } from "motion/react";
import { cn } from "../../lib/utils";

export interface ContactFormField {
  name: string;
  label: string;
  type: "text" | "email" | "tel" | "textarea";
  required?: boolean;
  placeholder?: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

export interface ContactFormProps {
  className?: string;
  onSubmit?: (data: ContactFormData) => void;
  variant?: "light" | "dark";
  submitLabel?: string;
  submitIcon?: ReactNode;
  fields?: ContactFormField[];
}

const defaultFields: ContactFormField[] = [
  {
    name: "name",
    label: "Name",
    type: "text",
    required: true,
    placeholder: "Your name",
  },
  {
    name: "email",
    label: "Email",
    type: "email",
    required: true,
    placeholder: "you@example.com",
  },
  {
    name: "message",
    label: "Message",
    type: "textarea",
    required: true,
    placeholder: "Your message...",
  },
];

export function ContactForm({
  className,
  onSubmit,
  variant = "dark",
  submitLabel = "Send Message",
  submitIcon,
  fields = defaultFields,
}: ContactFormProps) {
  const [values, setValues] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    fields.forEach((f) => {
      initial[f.name] = "";
    });
    return initial;
  });

  const handleChange = (name: string, value: string) => {
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const data: ContactFormData = {
      name: values.name ?? "",
      email: values.email ?? "",
      message: values.message ?? "",
    };
    onSubmit?.(data);
  };

  const isDark = variant === "dark";
  const inputClass = cn(
    "w-full rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-accent/30 transition-all duration-200",
    isDark
      ? "bg-white/[0.06] border border-white/[0.1] text-white placeholder:text-white/40"
      : "bg-white/70 border border-white/50 text-neutral-900 placeholder:text-neutral-400"
  );

  const labelClass = cn(
    "block text-sm font-medium mb-2",
    isDark ? "text-white/80" : "text-neutral-700"
  );

  return (
    <motion.form
      onSubmit={handleSubmit}
      className={cn("space-y-4", className)}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {fields.map((field) => (
        <div key={field.name}>
          <label htmlFor={field.name} className={labelClass}>
            {field.label}
            {field.required && (
              <span className={isDark ? "text-white/60" : "text-neutral-500"}>
                {" "}
                *
              </span>
            )}
          </label>
          {field.type === "textarea" ? (
            <textarea
              id={field.name}
              name={field.name}
              value={values[field.name] ?? ""}
              onChange={(e) => handleChange(field.name, e.target.value)}
              placeholder={field.placeholder}
              required={field.required}
              rows={4}
              className={cn(inputClass, "resize-none")}
            />
          ) : (
            <input
              id={field.name}
              name={field.name}
              type={field.type}
              value={values[field.name] ?? ""}
              onChange={(e) => handleChange(field.name, e.target.value)}
              placeholder={field.placeholder}
              required={field.required}
              className={inputClass}
            />
          )}
        </div>
      ))}
      <motion.button
        type="submit"
        className={cn(
          "w-full font-bold py-4 rounded-2xl text-white",
          "bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)]",
          "transition-colors duration-200"
        )}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <span className="flex items-center justify-center gap-2">
          {submitIcon}
          {submitLabel}
        </span>
      </motion.button>
    </motion.form>
  );
}

export default ContactForm;
