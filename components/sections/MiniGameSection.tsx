"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useCallback, useRef } from "react";
import dynamic from "next/dynamic";
import { giftConfig } from "@/data/giftConfig";
import BackButton from "@/components/navigation/BackButton";
import NextButton from "@/components/navigation/NextButton";
import ConfettiOverlay from "@/components/decorations/ConfettiOverlay";

const HeartScene = dynamic(() => import("@/components/3d/HeartScene"), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center w-full h-full">
      <p className="text-rose-400 text-sm animate-pulse">Loading ♡</p>
    </div>
  ),
});

const { game } = giftConfig;

type AnswerState = "idle" | "correct" | "wrong";

export default function MiniGameSection() {
  const [assembled, setAssembled] = useState<boolean[]>([false, false, false, false, false]);
  const [currentQ, setCurrentQ] = useState(0);
  const [inputValue, setInputValue] = useState("");
  const [answerState, setAnswerState] = useState<AnswerState>("idle");
  const [wrongMessage, setWrongMessage] = useState("");
  const [isComplete, setIsComplete] = useState(false);
  const [confettiActive, setConfettiActive] = useState(false);
  const [nextUnlocked, setNextUnlocked] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const allQuestions = game.questions;
  const isDone = currentQ >= allQuestions.length;
  const currentQuestion = isDone ? null : allQuestions[currentQ];

  const handleSubmit = useCallback(async () => {
    if (!currentQuestion || isSubmitting) return;
    const numAnswer = parseFloat(inputValue.trim());
    if (isNaN(numAnswer)) return;

    setIsSubmitting(true);

    if (Math.abs(numAnswer - currentQuestion.answer) < 0.01) {
      setAnswerState("correct");
      await new Promise((r) => setTimeout(r, 700));

      const nextAssembled = assembled.map((v, i) => i === currentQ ? true : v);
      setAssembled(nextAssembled);
      setInputValue("");
      await new Promise((r) => setTimeout(r, 1200));

      if (currentQ + 1 >= allQuestions.length) {
        setIsComplete(true);
        setCurrentQ(currentQ + 1);
        setAnswerState("idle");
        await new Promise((r) => setTimeout(r, 800));
        setConfettiActive(true);
        await new Promise((r) => setTimeout(r, 2500));
        setNextUnlocked(true);
      } else {
        setCurrentQ((q) => q + 1);
        setAnswerState("idle");
        setIsSubmitting(false);
        setTimeout(() => inputRef.current?.focus(), 100);
        return;
      }
    } else {
      const msgs = game.wrongMessages;
      setWrongMessage(msgs[Math.floor(Math.random() * msgs.length)]);
      setAnswerState("wrong");
      await new Promise((r) => setTimeout(r, 1800));
      setAnswerState("idle");
      setWrongMessage("");
    }

    setIsSubmitting(false);
  }, [currentQuestion, isSubmitting, inputValue, assembled, currentQ, allQuestions.length]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSubmit();
  };

  return (
    <div className="flex flex-col w-full h-full">
      <ConfettiOverlay active={confettiActive} onComplete={() => setConfettiActive(false)} />

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden">
        <div className="flex flex-col w-full max-w-lg mx-auto px-5 py-6 gap-4 pb-24">

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <p className="text-[#8D7B82] text-xs tracking-[0.25em] uppercase mb-1"
              style={{ fontFamily: "'DM Sans', sans-serif" }}>
              a little game
            </p>
            <h2 className="font-serif text-2xl text-[#3D2A31]"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              Complete My Heart ♡
            </h2>
          </motion.div>

          {/* Intro */}
          {!assembled.some(Boolean) && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-center text-[#8D7B82] text-xs whitespace-pre-line leading-relaxed"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              {game.introText}
            </motion.p>
          )}

          {/* 3D Heart */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="w-full rounded-2xl overflow-hidden"
            style={{
              height: "200px",
              background: "linear-gradient(135deg, #FFF8F7, #F8DDE5)",
              border: "1px solid #E8B8C5",
              boxShadow: "0 4px 20px rgba(201,130,151,0.12)",
            }}
          >
            <HeartScene assembled={assembled} isComplete={isComplete} />
          </motion.div>

          {/* Progress dots */}
          <div className="flex items-center justify-center gap-2">
            {allQuestions.map((_, i) => (
              <motion.div
                key={i}
                animate={{
                  scale: assembled[i] ? 1.2 : 1,
                  backgroundColor: assembled[i] ? "#C98297" : "#F8DDE5",
                }}
                className="w-2.5 h-2.5 rounded-full border border-rose-200"
                transition={{ type: "spring", stiffness: 300 }}
              />
            ))}
          </div>

          {/* Game area */}
          <AnimatePresence mode="wait">
            {isComplete ? (
              <motion.div
                key="complete"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.7 }}
                className="flex flex-col items-center gap-3 text-center py-4"
              >
                <motion.div
                  animate={{ scale: [1, 1.15, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                  className="text-4xl"
                >
                  ♡
                </motion.div>
                <h3 className="font-serif text-xl text-[#3D2A31]"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                  {game.completionTitle}
                </h3>
                <p className="text-[#8D7B82] text-sm italic"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                  {game.completionSubtext}
                </p>
              </motion.div>
            ) : (
              <motion.div
                key={currentQ}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.4 }}
                className="rounded-2xl p-5"
                style={{
                  background: "rgba(255,255,255,0.85)",
                  border: "1px solid #F8DDE5",
                  boxShadow: "0 4px 16px rgba(201,130,151,0.08)",
                  backdropFilter: "blur(8px)",
                }}
              >
                <p className="text-[#8D7B82] text-xs mb-2"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}>
                  Question {currentQ + 1} of {allQuestions.length}
                </p>

                <p className="text-[#3D2A31] text-sm leading-relaxed mb-4 whitespace-pre-line"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}>
                  {currentQuestion?.question}
                </p>

                {currentQuestion?.hint && (
                  <p className="text-[#8D7B82] text-xs italic mb-3"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                    Hint: {currentQuestion.hint}
                  </p>
                )}

                <div className="flex flex-col gap-2">
                  <input
                    ref={inputRef}
                    type="number"
                    inputMode="numeric"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Your answer..."
                    disabled={isSubmitting}
                    aria-label="Enter your answer"
                    className="w-full px-4 py-3 rounded-xl text-sm text-[#3D2A31]
                      outline-none transition-all duration-200
                      disabled:opacity-50"
                    style={{
                      background: "#FFFDF8",
                      border: answerState === "wrong" ? "1.5px solid #C98297" : "1.5px solid #F8DDE5",
                      fontFamily: "'DM Sans', sans-serif",
                    }}
                  />

                  <AnimatePresence mode="wait">
                    {answerState === "correct" && (
                      <motion.p
                        key="correct"
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="text-[#7A4053] text-sm text-center font-medium"
                      >
                        Correct! ♡
                      </motion.p>
                    )}
                    {answerState === "wrong" && (
                      <motion.p
                        key="wrong"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1, x: [0, -4, 4, -4, 4, 0] }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.4 }}
                        className="text-[#C98297] text-sm text-center"
                      >
                        {wrongMessage}
                      </motion.p>
                    )}
                  </AnimatePresence>

                  <motion.button
                    onClick={handleSubmit}
                    disabled={isSubmitting || !inputValue.trim()}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    aria-label="Submit answer"
                    className="w-full py-3 rounded-xl text-sm font-medium text-white
                      transition-all duration-200 min-h-[44px]
                      disabled:opacity-40 disabled:cursor-not-allowed"
                    style={{
                      background: "linear-gradient(135deg, #C98297, #7A4053)",
                      fontFamily: "'DM Sans', sans-serif",
                    }}
                  >
                    Submit ♡
                  </motion.button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Nav — outside scroll */}
      <div
        className="flex-shrink-0 flex items-center justify-between px-6 py-4"
        style={{
          background: "linear-gradient(to top, #FFF8F7 70%, transparent)",
          borderTop: "1px solid rgba(232,184,197,0.2)",
        }}
      >
        <BackButton />
        <NextButton disabled={!nextUnlocked} />
      </div>
    </div>
  );
}
