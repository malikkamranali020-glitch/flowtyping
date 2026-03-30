"use client"
import React, { useEffect, useRef, useState } from "react";
import { easyWords, mediumWords, hardWords } from '@/data/typing'
import { Box, Typography, Modal, Paper, useMediaQuery, Button, Select, MenuItem, InputLabel, FormControl } from "@mui/material";
import html2canvas from "html2canvas";
import CountUp from "react-countup";
const TypingTest = () => {
  const inputRef = useRef(null);

  const captureRef = useRef(null);
  const [timeLeft, setTimeLeft] = useState(60);
  const [typedChars, setTypedChars] = useState(0);
  const [typedWords, setTypedWords] = useState(0);
  const [accuracy, setAccuracy] = useState(0);
  const [inputValue, setInputValue] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [showStartTag, setShowStartTag] = useState(true);
  const isMobile = useMediaQuery("(max-width:768px)");
  // Prev values for CountUp (prevents animation from restarting at 0)
  const [prevValues, setPrevValues] = useState({
    "Words/min": 0,
    "Chars/min": 0,
    "% Accuracy": 0,
  });
  useEffect(() => {
    setPrevValues({
      "Words/min": typedWords,
      "Chars/min": typedChars,
      "% Accuracy": accuracy,
    });
  }, [typedWords, typedChars, accuracy]);

  const [level, setLevel] = useState(1);
  const [words, setWords] = useState([]);
  function shuffleArray(array) {
    return array
      .map((a) => ({ sort: Math.random(), value: a }))
      .sort((a, b) => a.sort - b.sort)
      .map((a) => a.value);
  }
  function getWordsByLevel(level) {
    if (level === 1) return shuffleArray(easyWords).slice(0, 100);
    if (level === 2) return shuffleArray(mediumWords).slice(0, 150);
    if (level === 3) return shuffleArray(hardWords).slice(0, 200);
    return [];
  }
  useEffect(() => {
    setWords(getWordsByLevel(level));
  }, [level]);
  const [typedHistory, setTypedHistory] = useState({});
  const wordRefs = useRef([]);
  const correctChars = useRef(0);
  const totalTyped = useRef(0);
  const timerRef = useRef(null);
  useEffect(() => {
    if (!hasStarted) return;

    if (timeLeft === 0) {
      setShowModal(true);
      return;
    }

    const interval = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [hasStarted, timeLeft]);

  useEffect(() => {
    if (!inputValue) return;

    // Start timer on first input (mobile safe)
    if (!hasStarted) {
      setHasStarted(true);
    }

    // ✅ Mobile-safe space detection
    if (inputValue.endsWith(" ")) {
      const typedWord = inputValue.trim();

      if (!typedWord) {
        setInputValue("");
        return;
      }

      const newTotalChars = totalTyped.current + typedWord.length;
      totalTyped.current = newTotalChars;

      if (typedWord === words[currentIndex]) {
        correctChars.current += typedWord.length;
      }

      setTypedChars(newTotalChars);

      setTypedWords((prev) =>
        typedWord === words[currentIndex] ? prev + 1 : prev
      );

      setAccuracy(
        Math.round((correctChars.current / newTotalChars) * 100) || 0
      );

      setTypedHistory((prev) => ({
        ...prev,
        [currentIndex]: typedWord,
      }));

      setCurrentIndex((prev) => prev + 1);
      setInputValue("");

      // Keep focus on mobile
      inputRef.current?.focus();
    }
  }, [inputValue]);

  const handleKeyDown = (e) => {
    if (!hasStarted) setHasStarted(true);

    if (e.key === " ") {
      e.preventDefault();

      if (!inputValue.trim()) return;

      const newTotalChars = totalTyped.current + inputValue.length;
      totalTyped.current = newTotalChars;

      if (inputValue === words[currentIndex]) {
        correctChars.current += inputValue.length;
      }

      setTypedChars(newTotalChars);

      setTypedWords((prev) =>
        inputValue === words[currentIndex] ? prev + 1 : prev
      );

      setAccuracy(
        Math.round((correctChars.current / newTotalChars) * 100) || 0
      );

      setTypedHistory((prev) => ({
        ...prev,
        [currentIndex]: inputValue,
      }));

      setCurrentIndex((prev) => prev + 1);
      setInputValue("");

      // ✅ Important for mobile
      setTimeout(() => {
        inputRef.current?.focus();
      }, 0);
    }
  };


  const resetTest = () => {
    setTimeLeft(60);
    setTypedChars(0);
    setTypedWords(0);
    setAccuracy(0);
    setInputValue("");
    setCurrentIndex(0);
    correctChars.current = 0;
    totalTyped.current = 0;
    setShowModal(false);
    setHasStarted(false);
    setTypedHistory({});
    setPrevValues({
      "Words/min": 0,
      "Chars/min": 0,
      "% Accuracy": 0,
    });
  };
  return (
<Box
  sx={{
    background: "linear-gradient(135deg, #fdfbff 0%, #ede9fe 25%, #e0f2fe 50%, #f5d0fe 75%, #f5f3ff 100%)",
    py: 6,
  }}
>
    
      <Typography
        variant="subtitle2"
        align="center"
        sx={{ color: "#666", letterSpacing: "2px", textTransform: "uppercase" }}
      >
        TypeFast as you can
      </Typography>
      <Typography
        variant="h2"
        align="center"
        sx={{
          mb: 6,
          fontWeight: "bold",
          color: "#333",
          letterSpacing: "1px",
          fontSize: { xs: "1.8rem", sm: "2.5rem", md: "3rem" },
        }}
      >
        How Fast Can You Type?
      </Typography>
      <Box
        className="stats-section"
        sx={{
          display: "flex",
          justifyContent: "center",
          gap: 6,
          mb: 8,
          flexWrap: "wrap",
          alignItems: "flex-end",
        }}
      >
        <Box sx={{ textAlign: "center" }}>
          {/* ⏱ G-SHOCK Style Hybrid Clock (Flat Light Background) */}
          <Box sx={{ textAlign: "center" }}>
            <Paper
              elevation={0}
              className="stats-clock"
              sx={{
                width: 110,
                height: 110,
                borderRadius: "50%",
                position: "relative",
                backgroundColor: "white",
                border: "3px solid #4F46E5 ",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                overflow: "hidden",
              }}
            >
              {/* Analog Hand */}
              <Box
                sx={{
                  position: "absolute",
                  width: "2px",
                  height: "40%",
                  backgroundColor: "#000",
                  top: "10%",
                  left: "50%",
                  transformOrigin: "bottom center",
                  transform: `rotate(${(360 * (60 - timeLeft)) / 60}deg) translate(-50%, 0)`,
                  transition: "transform 1s linear",
                  zIndex: 1,
                }}
              />

              {/* Center Dot */}
              <Box
                sx={{
                  position: "absolute",
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  backgroundColor: "#000",
                  zIndex: 1,
                }}
              />

              {/* Digital Display */}
              <Box
                sx={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  width: 55,
                  height: 55,
                  borderRadius: "50%",
                  background: "#5f58e4",
                  border: "1px solid white",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  zIndex: 2,
                }}
              >
                <Typography
                  variant="h5"

                  sx={{
                    color: "white",
                    fontWeight: "bold",
                    fontFamily: "'Digital-7 Mono', monospace",
                    letterSpacing: "1px",
                    userSelect: "none",
                  }}
                >
                  {String(timeLeft).padStart(2, "0")}
                </Typography>
              </Box>
            </Paper>

            <Typography
              variant="subtitle2"
              className="stats-label"
              sx={{
                mt: 1,
                color: "#000", // consistent with other labels
                fontWeight: 600,
                letterSpacing: "1px",
              }}
            >
              SECONDS
            </Typography>
          </Box>

        </Box>

        {[
          ["Words/min", typedWords],
          ["Chars/min", typedChars],
          ["% Accuracy", accuracy],
        ].map(([label, value], i) => (
          <Box key={i} sx={{ textAlign: "center" }}>
            <Paper
              elevation={6}
              className="boxes"
              sx={{
                minWidth: 110,
                height: 110,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                bgcolor: "white",
                borderRadius: "50%",
                border: "1px solid rgb(200, 200, 200)",
                boxShadow: "0 0px 0px rgba(0,0,0,0.1)",
              }}
            >
              <Typography
                variant="h3"
                className="stats-font"
                sx={{
                  color: "#1b1b20",
                  fontWeight: "bold",
                  fontFamily: "'Digital-7 Mono', monospace",
                  letterSpacing: "2px",
                }}
              >
                <CountUp
                  start={prevValues[label] || 0}
                  end={value}
                  duration={0.8}
                  separator=","
                  preserveValue
                />
              </Typography>
            </Paper>
            <Typography
              variant="subtitle2"
              className="stats-label"
              sx={{ mt: 1, color: "#333", fontWeight: 600, letterSpacing: "1px" }}
            >
              {label}
            </Typography>
          </Box>
        ))}
      </Box>
      <Box
        className="typing-level"
        sx={{
          width: {
            xs: "40%",
            sm: "80%",
            md: "75%",
          },
          margin: {
            sm: "auto"
          }
        }}
      >
        <Box
          sx={{
            display: "flex",
            width: {
              xs: "100%",
              sm: "60%",
              md: "20%",
            },
            gap: 2,
            mb: 1,
          }}
        >
          <FormControl fullWidth size="small">
            <InputLabel
              id="level-select-label"
              className="select-level-heading"
              sx={{
                fontSize: {
                  xs: "14px",
                  sm: "14px",
                  md: "16px",
                },
                top: {
                  md: "0px",
                },
                left: {
                  xs: "-4px"
                },
                bottom: {
                  xs: "-40px"
                }
              }}
            >
              Select Level
            </InputLabel>
            <Select
              labelId="level-select-label"
              value={level}
              label="Select Level"
              onChange={(e) => setLevel(e.target.value)}
              disabled={hasStarted}
              sx={{
                fontSize: {
                  xs: "12px",
                  md: "16px",
                },
                height: {
                  xs: "30px",
                  md: "50px",
                },
                borderRadius: "10px",

                "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                  borderColor: "black",
                  borderWidth: "1px",
                },
              }}
              MenuProps={{
                PaperProps: {
                  sx: {
                    backgroundColor: "#fff",
                    borderRadius: "12px",
                    boxShadow: "0px 6px 18px rgba(0,0,0,0.1)",
                    "& .MuiMenuItem-root": {
                      fontSize: "12px",
                      "&.Mui-selected": {
                        backgroundColor: "#f5f5f5 !important",
                        color: "#000",
                      },
                      "&:hover": {
                        backgroundColor: "#f5f5f5",
                        color: "#000",
                      },
                    },
                  },
                },
              }}
            >
              <MenuItem value={1}>Level 1 (Easy)</MenuItem>
              <MenuItem value={2}>Level 2 (Medium)</MenuItem>
              <MenuItem value={3}>Level 3 (Hard)</MenuItem>
            </Select>

          </FormControl>
        </Box>
      </Box>
      <Box
        className="typing-area"
        sx={{
          width: "75%",
          height: "120px",
          mx: "auto",
          p: 5,
          bgcolor: "white",
          borderRadius: 4,
          boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {showStartTag && (
          <Box className="start-tag">
            <Typography variant="h6" sx={{ fontWeight: "bold", fontSize: "12px", color: "white" }}>
              Start Typing...
            </Typography>
          </Box>
        )}

        {/* ✅ Words rendering */}
        <Box
          className="typing-words"
          sx={{
            display: "flex",
            gap: { xs: 1, md: 2 },
            position: "relative",
            transition: "transform 0.3s ease",
            whiteSpace: "nowrap",
            transform: isMobile
              ? `translateX(calc(10px - ${wordRefs.current[currentIndex]?.offsetLeft || 0}px))`
              : `translateX(calc(50% - ${wordRefs.current[currentIndex]?.offsetLeft || 0}px))`,
          }}
        >
          {words.map((w, i) => {
            const typedWord = typedHistory[i] || "";
            const isCompleted = i < currentIndex;
            const isWordWrong = isCompleted && typedWord !== w;

            return (
              <Typography
                key={i}
                ref={(el) => (wordRefs.current[i] = el)}
                variant="h4"
                sx={{
                  fontWeight: i === currentIndex ? "bold" : "normal",
                  opacity: isCompleted ? 0.3 : 1,
                  transition: "0.3s",
                  lineHeight: "1.6rem",
                  textDecoration: isWordWrong ? "line-through" : "none",
                  color: isWordWrong ? "#FF0000" : "inherit",
                }}
              >
                {w.split("").map((char, j) => {
                  let style = { color: "#000000ff" };
                  if (i === currentIndex) {
                    if (j < inputValue.length) {
                      if (inputValue[j] === char) {
                        style.color = "#0040ffff";
                      } else {
                        style.color = "#FF0000";
                        style.textDecoration = "line-through";
                      }
                    }
                  } else if (isCompleted && !isWordWrong) {
                    if (typedWord[j] === char) {
                      style.color = "#0040ffff";
                    } else {
                      style.color = "#FF0000";
                      style.textDecoration = "line-through";
                    }
                  }
                  return (
                    <span key={j} style={{ position: "relative", display: "inline-flex", alignItems: "baseline" }}>
                      {i === currentIndex && j === inputValue.length && <span className="custom-caret" />}
                      <span style={isWordWrong ? { color: "#FF0000", textDecoration: "line-through" } : style}>
                        {char}
                      </span>
                    </span>
                  );
                })}
                {i === currentIndex && inputValue.length === w.length && <span className="custom-caret" />}
              </Typography>
            );
          })}
        </Box>

        <input
          ref={inputRef}
          autoFocus
          value={inputValue}
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
          onChange={(e) => {
            setInputValue(e.target.value);
            if (showStartTag) setShowStartTag(false);
          }}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            fontSize: "1.5rem",
            textAlign: "center",
            background: "transparent",
            border: "none",
            outline: "none",
            color: "transparent",
            caretColor: "transparent",
          }}
        />



        {/* Caret CSS */}
        <style>
          {`
      .custom-caret {
        display: inline-block;
        width: 2px;
        height: 1.6rem;
        background: black;
        margin-right: 1px;
        animation: blink 1s step-start infinite;
        vertical-align: bottom;
      }
      @keyframes blink {
        50% { opacity: 0; }
      }
    `}
        </style>
      </Box>

      <Modal open={showModal} onClose={resetTest}>
        <Box
          sx={{
            bgcolor: "#fefefe",
            p: 4,
            borderRadius: 1.5,
            width: { xs: "90%", sm: 600 },
            mx: "auto",
            mt: { xs: "10vh", sm: "15vh" },
          }}
        >
          <Box
            ref={captureRef}
            sx={{
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              justifyContent: "space-between",
              alignItems: "center",
              gap: { xs: 3, sm: 0 },
            }}
          >
            {/* Left content */}
            <Box
              sx={{
                flex: 1,
                pr: { xs: 0, sm: 3 },
                textAlign: { xs: "center", sm: "left" },
              }}
            >
              <Typography
                variant="h5"
                sx={{
                  fontWeight: "bold",
                  fontSize: { xs: "24px", sm: "32px" },
                  mb: 1.5,
                }}
              >
                {typedWords >= 40
                  ? "You're an Octopus"
                  : typedWords >= 25
                    ? "You're a Leopard"
                    : "You're a Tortoise"}
              </Typography>

              {/* ✅ Level display */}
              <Typography
                variant="subtitle1"
                sx={{
                  fontWeight: "600",
                  color: "#555",
                  mb: 2,
                }}
              >
                {level === 1
                  ? "Level: Easy"
                  : level === 2
                    ? "Level: Medium"
                    : "Level: Hard"}
              </Typography>

              <Typography sx={{ fontSize: { xs: "0.9rem", sm: "1rem" }, mb: 2 }}>
                Neat! You type with the speed of{" "}
                <span
                  style={{
                    background: "#ffeb3b",
                    padding: "2px 6px",
                    borderRadius: "4px",
                  }}
                >
                  {typedWords} WPM
                </span>{" "}
                ({typedChars} CPM). Your accuracy was{" "}
                <strong>{accuracy}%</strong>. Good job!
              </Typography>
            </Box>

            {/* Right Image */}
            <Box
              sx={{
                flex: 1,
                textAlign: "center",
                mt: { xs: 3, sm: 0 },
              }}
            >
              <img
                src={
                  typedWords >= 40
                    ? "/assets/popup/octopus.avif"
                    : typedWords >= 25
                      ? "/assets/popup/leopards.avif"
                      : "/assets/popup/turtle.avif"
                }
                alt="Result Animal"
                style={{
                  width: "100%",
                  maxWidth: 270,
                }}
              />
            </Box>
          </Box>

          {/* Buttons */}
          <Box
            sx={{
              display: "flex",
              gap: 2,
              justifyContent: { xs: "center", sm: "flex-start" },
              flexWrap: "wrap",
              mt: 3,
            }}
          >
            <button
              onClick={resetTest}
              style={{
                border: "2px solid #fbc02d",
                background: "white",
                padding: "10px 20px",
                borderRadius: "8px",
                fontWeight: "bold",
                cursor: "pointer",
              }}
            >
              Try again
            </button>
            <button
              onClick={() => {
                if (captureRef.current) {
                  html2canvas(captureRef.current).then((canvas) => {
                    const link = document.createElement("a");
                    link.download = "typing-result.png";
                    link.href = canvas.toDataURL("image/png");
                    link.click();
                  });
                }
              }}
              style={{
                border: "none",
                background: "#fbc02d",
                padding: "10px 20px",
                borderRadius: "8px",
                fontWeight: "bold",
                cursor: "pointer",
              }}
            >
              Save
            </button>
          </Box>
        </Box>
      </Modal>
    </Box>

  );
};

export default TypingTest;
