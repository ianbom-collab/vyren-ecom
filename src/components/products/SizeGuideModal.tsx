"use client";

import { useState } from "react";
import { X } from "lucide-react";

interface SizeGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  category: string;
}

export default function SizeGuideModal({ isOpen, onClose, category }: SizeGuideModalProps) {
  const [unit, setUnit] = useState<"cm" | "in">("cm");

  if (!isOpen) return null;

  const isFootwear = category.toLowerCase() === "footwear";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-obsidian/85 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-xl bg-rich border border-bordergrey p-6 sm:p-8 z-10 animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between pb-4 border-b border-bordergrey/40 mb-6">
          <div>
            <span className="text-[10px] tracking-[0.25em] uppercase font-mono text-stone block">
              MEASUREMENT SPECIFICATION
            </span>
            <h3 className="text-lg font-light tracking-[0.14em] uppercase text-ivory">
              SIZE GUIDE
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-stone hover:text-ivory transition-colors"
            aria-label="Close size guide"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Unit Toggle */}
        {!isFootwear && (
          <div className="flex items-center justify-end gap-2 mb-4">
            <span className="text-[10px] font-mono tracking-widest text-stone uppercase">UNIT:</span>
            <div className="inline-flex border border-bordergrey/60 p-0.5 rounded">
              <button
                onClick={() => setUnit("cm")}
                className={`text-[10px] font-mono px-2 py-0.5 uppercase ${
                  unit === "cm" ? "bg-surface text-ivory font-bold" : "text-stone hover:text-ivory"
                }`}
              >
                CM
              </button>
              <button
                onClick={() => setUnit("in")}
                className={`text-[10px] font-mono px-2 py-0.5 uppercase ${
                  unit === "in" ? "bg-surface text-ivory font-bold" : "text-stone hover:text-ivory"
                }`}
              >
                IN
              </button>
            </div>
          </div>
        )}

        {/* Size Table */}
        <div className="overflow-x-auto no-scrollbar">
          {isFootwear ? (
            <table className="w-full text-left text-xs font-mono">
              <thead>
                <tr className="border-b border-bordergrey/60 text-stone">
                  <th className="py-2.5">EU</th>
                  <th className="py-2.5">US M</th>
                  <th className="py-2.5">UK</th>
                  <th className="py-2.5">FOOT LENGTH (CM)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-bordergrey/30 text-ivory">
                <tr><td className="py-2.5">40</td><td>7.5</td><td>6.5</td><td>25.5</td></tr>
                <tr><td className="py-2.5">41</td><td>8.5</td><td>7.5</td><td>26.2</td></tr>
                <tr><td className="py-2.5">42</td><td>9.0</td><td>8.0</td><td>27.0</td></tr>
                <tr><td className="py-2.5">43</td><td>10.0</td><td>9.0</td><td>27.8</td></tr>
                <tr><td className="py-2.5">44</td><td>11.0</td><td>10.0</td><td>28.5</td></tr>
              </tbody>
            </table>
          ) : (
            <table className="w-full text-left text-xs font-mono">
              <thead>
                <tr className="border-b border-bordergrey/60 text-stone">
                  <th className="py-2.5">SIZE</th>
                  <th className="py-2.5">CHEST</th>
                  <th className="py-2.5">SHOULDER</th>
                  <th className="py-2.5">LENGTH</th>
                  <th className="py-2.5">SLEEVE</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-bordergrey/30 text-ivory">
                {unit === "cm" ? (
                  <>
                    <tr><td className="py-2.5 font-bold">XS</td><td>96</td><td>45</td><td>68</td><td>63</td></tr>
                    <tr><td className="py-2.5 font-bold">S</td><td>102</td><td>47</td><td>70</td><td>64</td></tr>
                    <tr><td className="py-2.5 font-bold">M</td><td>108</td><td>49</td><td>72</td><td>65</td></tr>
                    <tr><td className="py-2.5 font-bold">L</td><td>114</td><td>51</td><td>74</td><td>66</td></tr>
                    <tr><td className="py-2.5 font-bold">XL</td><td>120</td><td>53</td><td>76</td><td>67</td></tr>
                  </>
                ) : (
                  <>
                    <tr><td className="py-2.5 font-bold">XS</td><td>37.8</td><td>17.7</td><td>26.7</td><td>24.8</td></tr>
                    <tr><td className="py-2.5 font-bold">S</td><td>40.1</td><td>18.5</td><td>27.5</td><td>25.2</td></tr>
                    <tr><td className="py-2.5 font-bold">M</td><td>42.5</td><td>19.3</td><td>28.3</td><td>25.6</td></tr>
                    <tr><td className="py-2.5 font-bold">L</td><td>44.8</td><td>20.0</td><td>29.1</td><td>26.0</td></tr>
                    <tr><td className="py-2.5 font-bold">XL</td><td>47.2</td><td>20.8</td><td>29.9</td><td>26.4</td></tr>
                  </>
                )}
              </tbody>
            </table>
          )}
        </div>

        <p className="text-[10px] text-stone tracking-wider leading-relaxed mt-6">
          Measurements indicate garment proportions. Our silhouettes feature an oversized architectural drape. For a tailored, closer fit, consider sizing down.
        </p>
      </div>
    </div>
  );
}
