"use client";
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

const getDaysInMonth = (y, m) => new Date(y, m + 1, 0).getDate();
const getFirstDay = (y, m) => new Date(y, m, 1).getDay();

export default function Calendar() {
  const today = new Date();

  const [month, setMonth] = useState(today.getMonth());
  const [year, setYear] = useState(today.getFullYear());

  const [start, setStart] = useState(null);
  const [end, setEnd] = useState(null);
  const [notes, setNotes] = useState({});

  useEffect(() => {
    const saved = localStorage.getItem("notes");
    if (saved) setNotes(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  const days = getDaysInMonth(year, month);
  const first = getFirstDay(year, month);

  const handleClick = (d) => {
    if (!start || (start && end)) {
      setStart(d);
      setEnd(null);
    } else if (d < start) {
      setStart(d);
    } else {
      setEnd(d);
    }
  };

  const isInRange = (d) => start && end && d > start && d < end;

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black flex items-center justify-center p-4">

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative bg-[#111] text-white rounded-xl shadow-2xl w-full max-w-4xl overflow-hidden"
      >

        {/* 🔥 SPIRAL */}
        <div className="absolute -top-10 left-1/2 -translate-x-1/2 flex gap-2">
          {[...Array(7)].map((_, i) => (
            <div
              key={i}
              className="w-4 h-2 border-2 border-gray-400 rounded-b-full border-t-0"
            />
          ))}
        </div>

        {/* HERO */}
        <div
          className="h-40 md:h-56 relative"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1500530855697-b586d89ba3ee)",
            backgroundSize: "cover",
            backgroundPosition: "center"
          }}
        >
          <div className="absolute inset-0 bg-black/60" />

          <div className="absolute bottom-4 right-4 text-right">
            <h2 className="text-lg md:text-xl font-bold">
              {new Date(year, month).toLocaleString("default", {
                month: "long"
              })}
            </h2>
            <p className="text-gray-400 text-sm">{year}</p>
          </div>
        </div>

        {/* BODY */}
        <div className="flex flex-col md:flex-row">

          {/* 📅 CALENDAR */}
          <div className="w-full md:w-1/2 p-4">

            <div className="grid grid-cols-7 text-xs mb-2 text-center text-gray-400">
              {["S","M","T","W","T","F","S"].map((d,i) => (
                <div key={i}>{d}</div>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-1 text-sm">

              {[...Array(first)].map((_, i) => (
                <div key={i}></div>
              ))}

              {[...Array(days)].map((_, i) => {
                const d = i + 1;

                const isToday =
                  d === today.getDate() &&
                  month === today.getMonth() &&
                  year === today.getFullYear();

                return (
                  <motion.div
                    key={d}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => handleClick(d)}
                    className={`cursor-pointer p-2 md:p-3 rounded-lg text-center transition-all
                      ${start === d ? "bg-green-500 text-black" : ""}
                      ${end === d ? "bg-red-500 text-black" : ""}
                      ${isInRange(d) ? "bg-blue-400 text-black" : ""}
                      ${isToday ? "border border-white" : ""}
                      hover:bg-gray-700`}
                  >
                    {d}
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* 📝 NOTES */}
          <div className="w-full md:w-1/2 p-4 border-t md:border-t-0 md:border-l border-gray-700 bg-[#0d0d0d]">

            <h3 className="mb-3 text-lg font-semibold">📝 Notes</h3>

            <div className="relative h-40 md:h-[240px] border border-gray-700 rounded-lg bg-black/40 overflow-hidden">

              {/* LINES BELOW PLACEHOLDER */}
              <div className="absolute inset-x-0 bottom-0 top-8 pointer-events-none">
                {[...Array(12)].map((_, i) => (
                  <div key={i} className="border-b border-gray-700 h-6"></div>
                ))}
              </div>

              <textarea
                className="relative w-full h-full bg-transparent outline-none resize-none p-3 text-sm text-gray-200 placeholder:text-gray-500 leading-6"
                placeholder="Write something..."
                value={notes[start] || ""}
                onChange={(e) =>
                  setNotes({ ...notes, [start]: e.target.value })
                }
              />
            </div>

          </div>

        </div>
      </motion.div>
    </div>
  );
}