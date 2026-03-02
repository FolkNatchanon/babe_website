"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Lock, Gift } from "lucide-react";
import Image from "next/image";

function CountUpTimer({ startDate }: { startDate: string }) {
  const [timePassed, setTimePassed] = useState({
    years: 0,
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const start = new Date(startDate).getTime();

    const updateTimer = () => {
      const now = new Date();
      const startObj = new Date(startDate);

      let years = now.getFullYear() - startObj.getFullYear();
      let months = now.getMonth() - startObj.getMonth();
      let days = now.getDate() - startObj.getDate();

      let hours = now.getHours() - startObj.getHours();
      let minutes = now.getMinutes() - startObj.getMinutes();
      let seconds = now.getSeconds() - startObj.getSeconds();

      if (seconds < 0) {
        minutes--;
        seconds += 60;
      }
      if (minutes < 0) {
        hours--;
        minutes += 60;
      }
      if (hours < 0) {
        days--;
        hours += 24;
      }
      if (days < 0) {
        months--;
        // Get days in the previous month
        const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
        days += prevMonth.getDate();
      }
      if (months < 0) {
        years--;
        months += 12;
      }

      // We only display years and days in the UI, so we need to convert the leftover months into days.
      // A more accurate way to get the total days remaining after "years" have been subtracted:
      const anniversaryThisYear = new Date(startObj);
      anniversaryThisYear.setFullYear(now.getFullYear());

      if (now < anniversaryThisYear) {
        anniversaryThisYear.setFullYear(now.getFullYear() - 1);
      }

      const daysSinceAnniversary = Math.floor((now.getTime() - anniversaryThisYear.getTime()) / (1000 * 60 * 60 * 24));

      setTimePassed({ years, days: daysSinceAnniversary, hours, minutes, seconds });
    };

    updateTimer(); // Initial call
    const interval = setInterval(updateTimer, 1000);

    return () => clearInterval(interval);
  }, [startDate]);

  return (
    <div className="flex gap-2 sm:gap-4 md:gap-6 mt-6 sm:mt-8 justify-center text-center items-center">
      <div className="flex flex-col items-center">
        <span className="text-2xl sm:text-4xl md:text-5xl font-semibold tabular-nums">{timePassed.years}</span>
        <span className="text-[10px] sm:text-xs md:text-sm text-gray-500 mt-1 md:mt-2 uppercase tracking-wider">Years</span>
      </div>
      <div className="text-xl sm:text-3xl md:text-4xl font-light text-gray-300 mb-4 sm:mb-5 md:mb-6">:</div>
      <div className="flex flex-col items-center">
        <span className="text-2xl sm:text-4xl md:text-5xl font-semibold tabular-nums">{timePassed.days}</span>
        <span className="text-[10px] sm:text-xs md:text-sm text-gray-500 mt-1 md:mt-2 uppercase tracking-wider">Days</span>
      </div>
      <div className="text-xl sm:text-3xl md:text-4xl font-light text-gray-300 mb-4 sm:mb-5 md:mb-6">:</div>
      <div className="flex flex-col items-center">
        <span className="text-2xl sm:text-4xl md:text-5xl font-semibold tabular-nums">{timePassed.hours.toString().padStart(2, '0')}</span>
        <span className="text-[10px] sm:text-xs md:text-sm text-gray-500 mt-1 md:mt-2 uppercase tracking-wider">Hours</span>
      </div>
      <div className="text-xl sm:text-3xl md:text-4xl font-light text-gray-300 mb-4 sm:mb-5 md:mb-6">:</div>
      <div className="flex flex-col items-center">
        <span className="text-2xl sm:text-4xl md:text-5xl font-semibold tabular-nums">{timePassed.minutes.toString().padStart(2, '0')}</span>
        <span className="text-[10px] sm:text-xs md:text-sm text-gray-500 mt-1 md:mt-2 uppercase tracking-wider">Mins</span>
      </div>
      <div className="text-xl sm:text-3xl md:text-4xl font-light text-gray-300 mb-4 sm:mb-5 md:mb-6">:</div>
      <div className="flex flex-col items-center">
        <span className="text-2xl sm:text-4xl md:text-5xl font-semibold tabular-nums min-w-[3.5ch] sm:min-w-[4ch] md:min-w-[4ch] text-center">{timePassed.seconds.toString().padStart(2, '0')}</span>
        <span className="text-[10px] sm:text-xs md:text-sm text-gray-500 mt-1 md:mt-2 uppercase tracking-wider">Secs</span>
      </div>
    </div>
  );
}

function RainEffect() {
  const [raindrops, setRaindrops] = useState<{ id: number; left: number; delay: number; duration: number; size: number }[]>([]);

  useEffect(() => {
    // Determine how many drops we want based on screen size, keep it sparse
    const isMobile = window.innerWidth < 640;
    const dropCount = isMobile ? 8 : 15;

    const drops = Array.from({ length: dropCount }).map((_, i) => ({
      id: i,
      left: Math.random() * 100, // random x position %
      delay: Math.random() * 5,  // random delay to start sinking
      duration: 3 + Math.random() * 4, // falling speed between 3-7s
      size: 30 + Math.random() * 40,   // random size 30px-70px
    }));

    setRaindrops(drops);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden h-[100dvh] w-[100dvw] z-50">
      {raindrops.map((drop) => (
        <motion.div
          key={drop.id}
          className="absolute"
          style={{
            left: `${drop.left}%`,
            width: drop.size,
            height: drop.size
          }}
          initial={{ y: -100, rotate: 0 }}
          animate={{
            y: ['0vh', '110vh'],
            rotate: [0, 360],
          }}
          transition={{
            y: {
              duration: drop.duration,
              repeat: Infinity,
              ease: "linear",
              delay: drop.delay
            },
            rotate: {
              duration: drop.duration * 1.5,
              repeat: Infinity,
              ease: "linear"
            }
          }}
        >
          <div className="relative w-full h-full rounded-full shadow-[0_10px_20px_rgba(0,0,0,0.1)] overflow-hidden scale-110">
            <Image src="/rain.png" alt="rain" fill className="object-cover" />
          </div>
        </motion.div>
      ))}
    </div>
  );
}

export default function Home() {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [passcodeInput, setPasscodeInput] = useState("");
  const [errorMsg, setErrorMsg] = useState(false);
  const [isGiftOpened, setIsGiftOpened] = useState(false);
  const [showWrongAnswer, setShowWrongAnswer] = useState(false);
  const chatScrollRef = useRef<HTMLDivElement>(null);

  const presetMessages = [
    { id: 1, text: "สุขสันต์วันเกิดนะบี๋", sender: "us" },
    { id: 2, text: "ขอให้บี๋มีความสุขมากๆ", sender: "us" },
    { id: 3, text: "ยิ้มเยอะๆ", sender: "us" },
    { id: 4, text: "เศร้าน้อยๆ", sender: "us" },
    { id: 5, text: "อยู่ให้ชั้นรักแบบนี้ไปนานๆ", sender: "us" },
    { id: 6, text: "แล้วก็รักชั้นไปนานๆด้วย", sender: "us" },
    { id: 7, text: "ขอให้โลกใบนี้ใจดีกับบี๋นะ", sender: "us" },
    { id: 8, text: "ขอให้เป็นปีที่ดี", sender: "us" },
    { id: 9, text: "รักนะเคิ้บ", sender: "us" },
    { id: 10, text: "หมดแล้ว", sender: "us" },
    { id: 11, text: "บอกว่าหมดแล้วไง", sender: "us" },
    { id: 12, text: "หมดแล้วโว้ย!!!", sender: "us" },
  ];

  const [photoStage, setPhotoStage] = useState(1);
  const [messageIndex, setMessageIndex] = useState(0);
  const [messages, setMessages] = useState<{ id: number, text: string, sender: string }[]>([]);
  const [timelineIndex, setTimelineIndex] = useState(0);

  const handleSend = (e: React.FormEvent | React.MouseEvent) => {
    if (e) e.preventDefault();
    if (messageIndex < presetMessages.length) {
      setMessages([...messages, presetMessages[messageIndex]]);
      setMessageIndex(messageIndex + 1);
    }
  };

  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
    }
  }, [messages]);

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

  const handleNumberClick = (num: string) => {
    if (passcodeInput.length < 2) {
      const newCode = passcodeInput + num;
      setPasscodeInput(newCode);
      setErrorMsg(false);

      if (newCode.length === 2) {
        if (newCode === "23") {
          setIsUnlocked(true);
        } else {
          setErrorMsg(true);
          setTimeout(() => setPasscodeInput(""), 400); // clear after short delay
        }
      }
    }
  };

  const handleDelete = () => {
    setPasscodeInput(prev => prev.slice(0, -1));
    setErrorMsg(false);
  };

  if (!isUnlocked) {
    const dots = [0, 1]; // We know passcode is 2 digits

    return (
      <div
        className="w-full min-h-screen flex flex-col items-center justify-center text-white p-6 overflow-hidden relative"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url('/photo-lock.jpg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="w-full max-w-sm flex flex-col items-center text-center z-10"
        >
          <div className="mb-8">
            <Lock className="w-8 h-8 text-white/80 mx-auto mb-4" />
            <h1 className="text-2xl font-light tracking-wide mb-2">อายุเท่าไหร่แล้วน้อออ?</h1>
          </div>

          {/* Passcode Dots */}
          <div className={`flex gap-6 mb-16 h-4 transition-transform ${errorMsg ? 'animate-[shake_0.4s_ease-in-out]' : ''}`}>
            {dots.map((index) => (
              <div
                key={index}
                className={`w-3.5 h-3.5 rounded-full border border-white transition-all duration-200 ${index < passcodeInput.length ? 'bg-white' : 'bg-transparent'
                  } ${errorMsg ? 'border-red-500 bg-red-500' : ''}`}
              />
            ))}
          </div>

          {/* iOS Numpad */}
          <div className="grid grid-cols-3 gap-x-6 gap-y-4 max-w-[280px]">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
              <button
                key={num}
                onClick={() => handleNumberClick(num.toString())}
                className="w-[72px] h-[72px] rounded-full bg-white/10 hover:bg-white/20 active:bg-white/30 flex items-center justify-center text-3xl font-light transition-colors"
              >
                {num}
              </button>
            ))}
            <div /> {/* Empty cell */}
            <button
              onClick={() => handleNumberClick("0")}
              className="w-[72px] h-[72px] rounded-full bg-white/10 hover:bg-white/20 active:bg-white/30 flex items-center justify-center text-3xl font-light transition-colors"
            >
              0
            </button>
            <button
              onClick={handleDelete}
              className="w-[72px] h-[72px] flex items-center justify-center text-lg font-light text-white/80 active:opacity-50 transition-opacity"
            >
              Cancel
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <>
      {isGiftOpened && <RainEffect />}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="w-full flex justify-center bg-[#fffdf7] text-[#1a1a1a]"
      >
        <main className="w-full max-w-sm sm:max-w-2xl md:max-w-4xl lg:max-w-6xl mx-auto flex flex-col pt-6 sm:pt-10 pb-20 sm:pb-32 overflow-x-hidden">

          {/* Section 1: Hero */}
          <motion.section
            className="min-h-[80vh] flex flex-col items-center justify-center text-center p-4 sm:p-8 w-full"
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
          >
            <p className="text-base sm:text-lg md:text-xl text-gray-500 mt-2 tracking-wide">3 มีนาคม 2003</p>
            <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight mt-2 sm:mt-4">
              ความบรรลัยเกิดขึ้นต่อโลก
            </h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="mt-8 sm:mt-12 md:mt-16 bg-white/50 backdrop-blur-sm px-4 py-6 sm:p-8 md:p-10 lg:p-12 rounded-[2rem] border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] w-full max-w-[95%] sm:max-w-none mx-auto"
            >
              <CountUpTimer startDate="2003-03-03T00:00:00" />
            </motion.div>
          </motion.section>

          {/* Section 2: Photo Timeline */}
          <motion.section
            className="min-h-[70vh] md:min-h-[80vh] flex flex-col items-center justify-center p-4 sm:p-8 w-full"
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
          >
            <div
              className="flex gap-3 sm:gap-6 md:gap-10 lg:gap-16 justify-center items-center cursor-pointer transition-all w-full px-2"
              onClick={() => setPhotoStage(2)}
            >
              {/* Photo 1: เบบี้มุก */}
              <motion.div
                layout
                transition={{ ease: "easeOut", duration: 0.5 }}
                className="w-40 h-52 sm:w-56 sm:h-72 md:w-72 md:h-96 lg:w-[22rem] lg:h-[30rem] rounded-2xl sm:rounded-3xl bg-white border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex flex-col items-center justify-center overflow-hidden relative hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] hover:-translate-y-1"
              >
                <div className="flex-1 w-full relative bg-gray-50/50">
                  <Image src="/photo-2003.jpg" alt="เบบี้มุก" fill className="object-cover" />
                </div>
                <div className="pb-4 sm:pb-6 md:pb-8 pt-4 md:pt-6 bg-white relative z-10 w-full text-center">
                  <p className="text-sm sm:text-base md:text-lg lg:text-xl font-medium tracking-wide">
                    น้องมุก
                  </p>
                </div>
              </motion.div>

              {/* Photo 2: เมกามุก */}
              <AnimatePresence>
                {photoStage === 2 && (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.8, x: -20 }}
                    animate={{ opacity: 1, scale: 1, x: 0 }}
                    transition={{ ease: "easeOut", duration: 0.5 }}
                    className="w-40 h-52 sm:w-56 sm:h-72 md:w-72 md:h-96 lg:w-[22rem] lg:h-[30rem] rounded-2xl sm:rounded-3xl bg-white border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex flex-col items-center justify-center overflow-hidden relative hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] hover:-translate-y-1"
                  >
                    <div className="flex-1 w-full relative bg-gray-50/50">
                      <Image src="/photo-2026.jpg" alt="เมกามุก" fill className="object-cover" />
                    </div>
                    <div className="pb-4 sm:pb-6 md:pb-8 pt-4 md:pt-6 bg-white relative z-10 w-full text-center">
                      <p className="text-sm sm:text-base md:text-lg lg:text-xl font-medium tracking-wide">
                        พี่มุก
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <AnimatePresence>
              {photoStage === 1 && (
                <motion.p
                  exit={{ opacity: 0, y: 10 }}
                  className="mt-8 text-sm text-gray-400 animate-pulse tracking-wide"
                >
                  กดเพื่อดูวิวัฒนาการ
                </motion.p>
              )}
            </AnimatePresence>
            <AnimatePresence>
              {photoStage === 2 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8, duration: 0.5 }}
                  className="mt-12 md:mt-16 flex flex-col items-center gap-4 w-full"
                >
                  <p className="text-lg md:text-xl lg:text-2xl font-medium text-gray-700">ตอนไหนน่ารักกว่ากันรึ?</p>
                  <div className="flex gap-4 sm:gap-6 md:gap-8 mt-2">
                    <button
                      onClick={() => setShowWrongAnswer(true)}
                      className="px-6 sm:px-8 py-2.5 sm:py-3 md:py-4 md:px-10 rounded-full bg-white border border-gray-200 text-[#1a1a1a] font-medium shadow-sm hover:bg-gray-50 active:scale-95 transition-all text-sm sm:text-base md:text-lg"
                    >
                      น้องมุก
                    </button>
                    <button
                      onClick={() => setShowWrongAnswer(true)}
                      className="px-6 sm:px-8 py-2.5 sm:py-3 md:py-4 md:px-10 rounded-full bg-[#1a1a1a] text-white font-medium shadow-sm hover:bg-black active:scale-95 transition-all text-sm sm:text-base md:text-lg"
                    >
                      พี่มุก
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Custom Alert Modal */}
            <AnimatePresence>
              {showWrongAnswer && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setShowWrongAnswer(false)}
                    className="absolute inset-0 bg-black/40 backdrop-blur-sm"
                  />
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: 20 }}
                    className="relative bg-white rounded-3xl p-8 max-w-sm w-full text-center shadow-2xl overflow-hidden"
                  >
                    <div className="absolute top-0 left-0 right-0 h-1.5 bg-red-400" />
                    <motion.div
                      animate={{ rotate: [0, -10, 10, -10, 10, 0] }}
                      transition={{ duration: 0.5, delay: 0.2 }}
                      className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4"
                    >
                      <span className="text-2xl">❌</span>
                    </motion.div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-2">ผิดคับน้อง</h3>
                    <p className="text-gray-600 mb-6">ชั้นว่ามันน่ารักทั้งคู่ อิอิ</p>
                  </motion.div>
                </div>
              )}
            </AnimatePresence>
          </motion.section>

          {/* Section 4: Chat Interactive */}
          <motion.section
            className="min-h-[80vh] md:min-h-[90vh] flex flex-col items-center justify-center p-4 sm:p-6 w-full"
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
          >
            <div className="w-full max-w-sm sm:max-w-md md:max-w-2xl lg:max-w-3xl bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 overflow-hidden flex flex-col h-[60vh] md:h-[70vh] lg:h-[800px] max-h-[800px]">
              <div className="bg-white/80 backdrop-blur-md py-4 md:py-6 text-center border-b border-gray-100 font-medium text-sm md:text-base lg:text-lg tracking-wide z-10 sticky top-0">
                มารับคำอวยพรคับน้อง
              </div>

              <div
                ref={chatScrollRef}
                className="flex-1 overflow-y-auto p-5 flex flex-col gap-4 bg-gray-50/30 scroll-smooth"
              >
                {messages.length === 0 && (
                  <div className="m-auto text-sm text-gray-400"></div>
                )}
                {messages.map((msg) => (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    className={`max-w-[75%] rounded-2xl px-5 py-3 text-[15px] leading-relaxed tracking-wide ${msg.sender === "us"
                      ? "bg-gray-100 text-[#1a1a1a] self-start rounded-tl-sm"
                      : "bg-[#1a1a1a] text-white self-end rounded-tr-sm"
                      }`}
                  >
                    {msg.text}
                  </motion.div>
                ))}
              </div>

              <div className="p-4 bg-white border-t border-gray-100">
                <form onSubmit={handleSend} className="relative flex items-center">
                  <input
                    type="text"
                    readOnly
                    onClick={handleSend}
                    value={""}
                    placeholder={messageIndex < presetMessages.length ? "อย่ากดนะเขิน" : "หมดแล้วน้องเลิกกดได้ละ"}
                    className="w-full bg-gray-50 border border-gray-200 rounded-full py-3.5 md:py-4 lg:py-5 pl-5 md:pl-6 pr-14 md:pr-16 text-[15px] md:text-lg tracking-wide focus:outline-none focus:ring-1 focus:ring-gray-300 transition-all font-sans placeholder:text-gray-400 cursor-pointer"
                  />
                  <button
                    type="button"
                    onClick={handleSend}
                    disabled={messageIndex >= presetMessages.length}
                    className="absolute right-2 md:right-3 p-2.5 md:p-3 bg-[#1a1a1a] text-white rounded-full disabled:opacity-30 transition-all hover:bg-black active:scale-95"
                  >
                    <Send className="w-4 h-4 md:w-5 md:h-5" />
                  </button>
                </form>
              </div>
            </div>
          </motion.section>


          {/* Section 5: Ending */}
          <motion.section
            className="min-h-[80vh] flex flex-col items-center justify-center text-center p-4 sm:p-8 w-full relative overflow-hidden"
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
          >
            <div className="text-xl sm:text-2xl md:text-3xl lg:text-4xl leading-[2] text-gray-700 tracking-wide font-light z-10 relative mt-16 md:mt-24">
              <p>ขอบคุณบี๋นะ</p>
              <p>ที่เกิดมาให้ชั้นรัก</p>
              <p>อยู่ให้รักแบบนี้ไปนานๆเน้อ</p>
            </div>
            <div className="mt-12 w-full flex justify-center perspective-[1000px] z-10 relative">
              <AnimatePresence mode="wait">
                {!isGiftOpened ? (
                  <motion.button
                    key="gift-box"
                    initial={{ scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    whileHover={{ scale: 1.1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6, type: "spring", bounce: 0.5 }}
                    onClick={() => setIsGiftOpened(true)}
                    className="w-32 h-32 flex flex-col items-center justify-center text-[#1a1a1a] cursor-pointer relative group"
                  >
                    <motion.div
                      animate={{ y: [0, -10, 0] }}
                      transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                      className="relative"
                    >
                      <Gift className="w-16 h-16 group-hover:text-red-400 transition-colors" strokeWidth={1.5} />
                    </motion.div>
                    <p className="absolute -bottom-4 text-sm text-gray-400 tracking-wide font-light whitespace-nowrap opacity-70 group-hover:opacity-100 transition-opacity">แน่จริงแกก็เปิดดิ</p>
                  </motion.button>
                ) : (
                  <motion.div
                    key="gift-photo"
                    initial={{ rotateY: 90, opacity: 0, scale: 0.5 }}
                    animate={{ rotateY: 0, opacity: 1, scale: 1 }}
                    transition={{ type: "spring", damping: 20, stiffness: 100 }}
                    className="relative group mt-8 sm:mt-12 md:mt-16 mb-16 sm:mb-24"
                  >
                    <div className="w-56 h-72 sm:w-64 sm:h-80 md:w-80 md:h-[26rem] lg:w-96 lg:h-[32rem] rounded-xl md:rounded-2xl bg-white p-3 sm:p-4 md:p-5 pb-8 sm:pb-12 md:pb-16 shadow-[0_10px_40px_rgba(0,0,0,0.1)] rotate-[-2deg] hover:rotate-0 transition-transform duration-300">
                      <div className="relative w-full h-full rounded shadow-inner overflow-hidden">
                        <Image src="/photo-end.jpg" alt="ของขวัญพิเศษ" fill className="object-cover" />
                      </div>
                      <p className="absolute bottom-2 md:bottom-4 inset-x-0 text-center text-sm md:text-base lg:text-lg font-handwriting text-gray-600">อิอิ ♡</p>
                    </div>
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.3, type: "spring" }}
                      className="absolute -right-4 -top-4 text-4xl"
                    >
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.section>

        </main>
      </motion.div>
    </>
  );
}
