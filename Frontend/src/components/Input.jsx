import React from "react";

const Input = React.memo(({
    id,
    label,
    type = "text",
    name,
    value,
    placeholder,
    onChange,
    leftIcon: LeftIcon,
    autoComplete,
    disabled = false,
    required = false,
    className = "",
    ...props
}) => {
    return (
        <div className="space-y-1.5">
            {label && (
                <label
                    htmlFor={id}
                    className="block text-sm font-medium text-slate-700"
                >
                    {label}
                </label>
            )}

            <div
                className="flex items-center rounded-xl border bg-white transition-all duration-200"
            >
                {LeftIcon && (
                    <div className="pl-4 text-slate-400">
                        <LeftIcon size={18} />
                    </div>
                )}

                <input
                    id={id}
                    name={name}
                    type={type}
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                    autoComplete={autoComplete}
                    disabled={disabled}
                    required={required}
                    className={`w-full rounded-xl bg-transparent px-4 py-3 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none disabled:cursor-not-allowed disabled:bg-slate-50 ${className}`}
                    {...props}
                />
            </div>
        </div>
    );
});

Input.displayName = "Input";

export default Input;