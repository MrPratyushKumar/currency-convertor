import React, { useId } from "react";
import { motion } from "framer-motion";
import { Flag } from "./InlineFlags";

export default function InputBox({
  label,
  amount,
  onAmountChange,
  onCurrencyChange,
  currencyOptions = [],
  selectCurrency = "usd",
  amountDisable = false,
  currencyDisable = false,
  className = "",
}) {
  const id = useId();

  return (
    <div className={`flex items-center justify-between gap-4 bg-white/6 backdrop-blur-md p-3 rounded-2xl border border-white/8 ${className}`}>
      <div className="flex-1 min-w-0">
        <label htmlFor={id} className="block text-xs text-slate-200/80 mb-1">
          {label}
        </label>
        <input
          id={id}
          type="number"
          value={amount ?? ""}
          onChange={(e) => onAmountChange?.(Number(e.target.value))}
          disabled={amountDisable}
          className="w-full bg-transparent outline-none text-white placeholder:text-slate-300/60 text-lg font-semibold"
          placeholder="0.00"
        />
      </div>

      <div className="w-44 flex items-center justify-end gap-3">
        <motion.div
          className="relative w-10 h-10 rounded-full flex items-center justify-center"
          animate={{
            y: [0, -14, 0],       // cinematic float
            rotate: [0, 6, -6, 0] // gentle rotation sequence
          }}
          transition={{
            duration: 4.8,
            repeat: Infinity,
            repeatType: "loop",
            ease: "easeInOut",
          }}
        >
          {/* neon halo (glow) */}
          <div className="absolute inset-0 rounded-full blur-2xl opacity-40 bg-gradient-to-tr from-purple-400 via-indigo-400 to-cyan-400" />
          <div className="relative w-10 h-10 rounded-full overflow-hidden shadow-lg">
            <Flag code={selectCurrency} className="w-10 h-10" />
          </div>
        </motion.div>

        <div className="flex-1 min-w-0">
          <select
            value={selectCurrency}
            onChange={(e) => onCurrencyChange?.(e.target.value)}
            disabled={currencyDisable}
            className="w-full bg-white/6 backdrop-blur-sm rounded-lg py-2 px-3 text-white outline-none font-semibold"
          >
            {currencyOptions.length === 0 ? (
              <option value={selectCurrency}>{(selectCurrency || "").toUpperCase()}</option>
            ) : (
              currencyOptions.map((c) => (
                <option key={c} value={c}>
                  {c.toUpperCase()}
                </option>
              ))
            )}
          </select>
        </div>
      </div>
    </div>
  );
}
