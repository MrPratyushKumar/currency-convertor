import React, { useState, useMemo } from "react";
import Tilt from "react-parallax-tilt";
import { motion } from "framer-motion";
import InputBox from "./components/InputBox";
import useCurrencyInfo from "./hooks/useCurrencyInfo";
import { FiRefreshCw } from "react-icons/fi";
import "./index.css";

export default function App() {
  const [amount, setAmount] = useState(100);
  const [from, setFrom] = useState("usd");
  const [to, setTo] = useState("inr");
  const [convertedAmount, setConvertedAmount] = useState(0);

  const { data: currencyInfo, loading } = useCurrencyInfo(from);
  const options = useMemo(() => Object.keys(currencyInfo || {}), [currencyInfo]);

  const convert = () => {
    if (!currencyInfo || !currencyInfo[to]) return;
    setConvertedAmount((Number(amount) || 0) * currencyInfo[to]);
  };

  const swap = () => {
    setFrom(to);
    setTo(from);
    setAmount(convertedAmount);
    setConvertedAmount(amount);
  };

  return (
    <div className="relative w-full min-h-screen overflow-hidden bg-gradient-to-br from-slate-950 via-indigo-900 to-purple-900 text-white">

      {/* Left hero image (large, premium) */}
      <div className="absolute left-0 top-0 bottom-0 w-1/2 hidden lg:block">
        <div className="w-full h-full relative">
          <img
            src="https://images.pexels.com/photos/259027/pexels-photo-259027.jpeg"
            alt="currency hero"
            className="w-full h-full object-cover brightness-75"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/40"></div>

          <div className="absolute left-16 bottom-16 text-white">
            <h1 className="text-5xl font-extrabold tracking-tight drop-shadow-xl">Wealth • Convert • Grow</h1>
            <p className="mt-3 text-lg text-slate-100/80 max-w-lg">Cinematic conversions with live rates, floating flags and ultra-smooth motion.</p>
          </div>
        </div>
      </div>

      {/* Right centered card */}
      <div className="relative z-20 min-h-screen flex items-center justify-center lg:justify-end">
        <div className="w-full lg:w-1/2 px-6 py-12 flex items-center justify-center">
          <Tilt tiltMaxAngleX={6} tiltMaxAngleY={6} glareEnable={true} glareMaxOpacity={0.08} className="w-full max-w-xl">
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
              className="relative bg-gradient-to-br from-white/6 to-white/4 backdrop-blur-3xl border border-white/10 rounded-3xl p-8 shadow-2xl"
            >
              <div className="absolute -top-8 left-8 right-8 h-28 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-500 opacity-20 blur-2xl pointer-events-none"></div>

              <div className="flex items-center justify-between mb-4">
                <h2 className="text-3xl font-bold tracking-tight">Premium Converter</h2>
                <div className="flex items-center gap-2 text-sm text-slate-200/80">
                  <FiRefreshCw className="animate-spin-slow" />
                  Live
                </div>
              </div>

              <form onSubmit={(e) => { e.preventDefault(); convert(); }}>
                <div className="space-y-4">
                  <InputBox
                    label="From"
                    amount={amount}
                    onAmountChange={setAmount}
                    currencyOptions={options}
                    onCurrencyChange={setFrom}
                    selectCurrency={from}
                  />

                  <div className="flex justify-center my-3">
                    <button
                      type="button"
                      onClick={swap}
                      className="bg-gradient-to-r from-indigo-500 to-purple-600 px-5 py-2 rounded-full text-white shadow-xl transform hover:scale-105 transition"
                    >
                      ⇄ Swap
                    </button>
                  </div>

                  <InputBox
                    label="To"
                    amount={convertedAmount}
                    amountDisable
                    currencyOptions={options}
                    onCurrencyChange={setTo}
                    selectCurrency={to}
                  />

                  <button
                    type="submit"
                    className="mt-6 w-full bg-gradient-to-r from-purple-600 to-indigo-600 py-3 rounded-2xl font-semibold text-lg shadow-2xl"
                  >
                    Convert {from.toUpperCase()} → {to.toUpperCase()}
                  </button>
                </div>
              </form>

              <div className="mt-5 text-sm text-slate-200/70 text-center">
                {loading ? "Loading live rates..." : (options.length ? `Rates based on ${from.toUpperCase()}` : "Rates not available")}
              </div>

              <div className="mt-6 text-xs text-slate-400/70 text-center">
                Data from public API • Demo only
              </div>
            </motion.div>
          </Tilt>
        </div>
      </div>

      {/* ambient blobs */}
      <div className="absolute -left-40 top-20 w-72 h-72 rounded-full blur-3xl opacity-30 bg-gradient-to-tr from-purple-500 to-indigo-500"></div>
      <div className="absolute right-20 bottom-10 w-56 h-56 rounded-full blur-3xl opacity-20 bg-gradient-to-tr from-blue-400 to-purple-400"></div>

      <div className="absolute bottom-6 left-6 text-xs text-slate-300/50">Premium 4.0 • Cinematic Flags</div>
    </div>
  );
}
