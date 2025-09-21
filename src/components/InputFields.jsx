import React, { forwardRef, useId, useState } from "react";

const InputFields = forwardRef(({
  label,
  type = "text",
  className = "",
  ...props
}, ref) => {
  const id = useId();

  const isPassword = type === "password";
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="relative w-full">
      <input
        id={id}
        type={isPassword && showPassword ? "text" : type}
        ref={ref}
        className={`h-12 peer w-full border border-gray-300 rounded-lg px-4 pt-6 pb-2 text-black 
                   focus:border focus:border-purple-500 focus:bg-gray-100 transition-all duration-300 ease-in-out
                   ${className}`}
        {...props}
      />
      
      <label
        htmlFor={id}
        className="absolute left-4 top-2 text-gray-400 text-base font-normal pointer-events-none 
                   transition-all duration-300 ease-in-out
                   peer-placeholder-shown:top-6 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-base
                   peer-focus:top-1 peer-focus:text-purple-500 peer-focus:text-sm"
      >
        {label}
      </label>

      {isPassword && (
        <span
          onClick={() => setShowPassword((prev) => !prev)}
          className="absolute right-4 top-3 cursor-pointer text-gray-500"
        >
          {showPassword ? "🚫" : "👁"}
        </span>
      )}

    </div>
  );
});

export default InputFields;
