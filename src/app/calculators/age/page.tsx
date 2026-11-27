'use client';

import { useState } from 'react';

function ageParts(birth: Date, today: Date) {
  let years = today.getFullYear() - birth.getFullYear();
  let months = today.getMonth() - birth.getMonth();
  let days = today.getDate() - birth.getDate();

  if (days < 0) {
    months -= 1;
    const daysInPreviousMonth = new Date(today.getFullYear(), today.getMonth(), 0).getDate();
    days += daysInPreviousMonth;
  }
  if (months < 0) {
    years -= 1;
    months += 12;
  }
  return { years, months, days };
}

export default function AgeCalculator() {
  const [birthDate, setBirthDate] = useState('');
  const [result, setResult] = useState<{years:number;months:number;days:number} | null>(null);
  const [error, setError] = useState('');

  function calculate() {
    setError('');
    setResult(null);
    if (!birthDate) {
      setError('لطفاً تاریخ تولد را وارد کنید.');
      return;
    }
    const birth = new Date(birthDate + 'T00:00:00');
    const today = new Date();
    today.setHours(0,0,0,0);
    if (birth > today) {
      setError('تاریخ تولد نمی‌تواند در آینده باشد.');
      return;
    }
    setResult(ageParts(birth, today));
  }

  return (
    <main dir="rtl" className="min-h-screen bg-slate-50 px-5 py-10">
      <div className="mx-auto max-w-xl">
        <a href="/daftardastak/" className="text-sm text-emerald-800 hover:underline">← بازگشت به دفتردستک</a>
        <section className="mt-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <span className="rounded-full bg-emerald-900/5 px-3 py-1 text-sm text-emerald-800">تاریخ و زمان</span>
          <h1 className="mt-4 text-3xl font-black">محاسبه سن</h1>
          <p className="mt-3 leading-8 text-slate-600">سن دقیق خود را بر اساس تاریخ تولد، تا امروز محاسبه کنید.</p>
          <label htmlFor="birthDate" className="mt-6 block font-semibold">تاریخ تولد</label>
          <input id="birthDate" type="date" value={birthDate} onChange={(e)=>{setBirthDate(e.target.value);setResult(null);setError('')}} className="mt-2 w-full rounded-xl border border-slate-200 bg-white p-4 text-left" />
          <button onClick={calculate} className="mt-5 w-full rounded-xl bg-emerald-700 px-5 py-4 font-bold text-white transition hover:bg-emerald-800">محاسبه سن</button>
          {error && <p role="alert" className="mt-4 rounded-xl bg-red-50 p-4 text-red-700">{error}</p>}
          {result && <div aria-live="polite" className="mt-6 rounded-2xl bg-emerald-50 p-5 text-center">
            <p className="font-semibold text-emerald-900">سن شما</p>
            <div className="mt-4 grid grid-cols-3 gap-3">
              <div className="rounded-xl bg-white p-3"><strong className="block text-3xl text-emerald-800">{result.years}</strong><span className="mt-1 text-sm text-slate-600">سال</span></div>
              <div className="rounded-xl bg-white p-3"><strong className="block text-3xl text-emerald-800">{result.months}</strong><span className="mt-1 text-sm text-slate-600">ماه</span></div>
              <div className="rounded-xl bg-white p-3"><strong className="block text-3xl text-emerald-800">{result.days}</strong><span className="mt-1 text-sm text-slate-600">روز</span></div>
            </div>
          </div>}
          <p className="mt-5 text-xs leading-6 text-slate-500">تاریخ انتخاب‌شده توسط تقویم دستگاه شما وارد می‌شود. محاسبه بر مبنای تاریخ میلادی انجام می‌شود.</p>
        </section>
      </div>
    </main>
  );
}
