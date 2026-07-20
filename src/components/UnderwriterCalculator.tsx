'use client';

import React, { useState } from 'react';
import { ShieldCheck, DollarSign, Percent, HeartHandshake } from 'lucide-react';

export default function UnderwriterCalculator() {
  const [homePrice, setHomePrice] = useState(650000);
  const [downPaymentPct, setDownPaymentPct] = useState(20);
  const [interestRate, setInterestRate] = useState(6.5);
  const [loanTermYears, setLoanTermYears] = useState(30);
  const [propertyTaxRate, setPropertyTaxRate] = useState(1.8);

  const downPaymentAmount = Math.round((homePrice * downPaymentPct) / 100);
  const loanAmount = homePrice - downPaymentAmount;

  const monthlyRate = (interestRate / 100) / 12;
  const totalPayments = loanTermYears * 12;

  const monthlyPrincipalInterest = monthlyRate > 0
    ? Math.round((loanAmount * monthlyRate * Math.pow(1 + monthlyRate, totalPayments)) / (Math.pow(1 + monthlyRate, totalPayments) - 1))
    : Math.round(loanAmount / totalPayments);

  const monthlyTax = Math.round((homePrice * (propertyTaxRate / 100)) / 12);
  const monthlyInsurance = Math.round((homePrice * 0.0035) / 12);
  const totalMonthly = monthlyPrincipalInterest + monthlyTax + monthlyInsurance;

  return (
    <div className="bg-gradient-to-br from-slate-900 via-brand-950/60 to-slate-900 border border-brand-800/60 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-80 h-80 bg-gold-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800/80 pb-5">
        <div>
          <div className="inline-flex items-center space-x-2 bg-brand-900/80 border border-brand-700/50 px-3 py-1 rounded-full text-xs font-semibold text-gold-400 mb-2">
            <ShieldCheck className="w-4 h-4 text-gold-400" />
            <span>Senior Underwriter Mortgage Tool</span>
          </div>
          <h3 className="font-serif text-2xl font-bold text-white">
            Michigan Affordability & Mortgage Calculator
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Analyze your monthly commitment with precision mortgage underwriting metrics.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-5">
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs">
              <label className="text-slate-300 font-semibold flex items-center gap-1">
                <DollarSign className="w-3.5 h-3.5 text-gold-400" /> Target Home Price
              </label>
              <span className="font-mono text-sm font-bold text-gold-400 bg-slate-950 px-3 py-1 rounded-lg border border-slate-800">
                ${homePrice.toLocaleString()}
              </span>
            </div>
            <input
              type="range"
              min={150000}
              max={2500000}
              step={25000}
              value={homePrice}
              onChange={(e) => setHomePrice(Number(e.target.value))}
              className="w-full accent-gold-500 cursor-pointer h-2 bg-slate-950 rounded-lg"
            />
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs">
              <label className="text-slate-300 font-semibold flex items-center gap-1">
                <Percent className="w-3.5 h-3.5 text-gold-400" /> Down Payment ({downPaymentPct}%)
              </label>
              <span className="font-mono text-xs text-slate-300">
                ${downPaymentAmount.toLocaleString()}
              </span>
            </div>
            <div className="flex space-x-2">
              {[5, 10, 15, 20, 30].map((pct) => (
                <button
                  key={pct}
                  type="button"
                  onClick={() => setDownPaymentPct(pct)}
                  className={`flex-1 py-1.5 text-xs font-semibold rounded-lg border transition-all ${
                    downPaymentPct === pct
                      ? 'bg-brand-700 text-white border-brand-500 shadow-md'
                      : 'bg-slate-950 text-slate-400 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  {pct}%
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300">Interest Rate (%)</label>
              <input
                type="number"
                step="0.1"
                min="3.0"
                max="12.0"
                value={interestRate}
                onChange={(e) => setInterestRate(Number(e.target.value))}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-gold-500"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300">Loan Term (Years)</label>
              <select
                value={loanTermYears}
                onChange={(e) => setLoanTermYears(Number(e.target.value))}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-gold-500"
              >
                <option value={30}>30 Years Fixed</option>
                <option value={15}>15 Years Fixed</option>
                <option value={20}>20 Years Fixed</option>
              </select>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 bg-slate-950 p-6 rounded-2xl border border-slate-800 flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <span className="text-xs font-semibold text-slate-400 block uppercase tracking-wider">
              Estimated Monthly Outflow
            </span>
            <div className="flex items-baseline space-x-1">
              <span className="font-serif text-4xl font-extrabold text-gold-400">
                ${totalMonthly.toLocaleString()}
              </span>
              <span className="text-xs text-slate-400">/ month</span>
            </div>

            <div className="space-y-2.5 pt-3 border-t border-slate-800 text-xs">
              <div className="flex justify-between text-slate-300">
                <span>Principal & Interest</span>
                <span className="font-mono font-semibold">${monthlyPrincipalInterest.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Est. Michigan Property Tax (1.8%)</span>
                <span className="font-mono font-semibold">${monthlyTax.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Est. Homeowners Insurance</span>
                <span className="font-mono font-semibold">${monthlyInsurance.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-slate-400 pt-1 text-[11px]">
                <span>Total Loaned Amount</span>
                <span className="font-mono">${loanAmount.toLocaleString()}</span>
              </div>
            </div>
          </div>

          <div className="bg-brand-950/90 border border-brand-800/60 p-3.5 rounded-xl text-[11px] text-purple-200 flex items-start gap-2.5">
            <HeartHandshake className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-white block">The Underwriter Edge</span>
              <span>Akankshya pre-screens your financing to lock ideal terms and protect your earnest deposit.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
