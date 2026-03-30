 import {
   FaKeyboard,
   FaChartLine,
   FaGlobe,
   FaSun,
   FaPlayCircle,
   FaStopwatch,
   FaTachometerAlt,
   FaChartPie,
 } from "react-icons/fa";
 import { BsSpeedometer, BsGraphUp, BsGear, BsBarChart } from "react-icons/bs";

 const features = [
    {
      icon: <FaKeyboard className="text-primary fs-2 mb-3" />,
      title: "Real-Time Typing Accuracy",
      desc: "Instantly track your typing speed and accuracy as you type. Our WPM test online highlights errors in real time so you can improve with every typing session.",
    },
    {
      icon: <FaChartLine className="text-primary fs-2 mb-3" />,
      title: "Detailed WPM Performance Reports",
      desc: "Get a full breakdown of your WPM, error rate, and consistency after each typing speed test — so you can track progress and improve typing speed continuously.",
    },
    {
      icon: <FaGlobe className="text-primary fs-2 mb-3" />,
      title: "Global Typing Leaderboard",
      desc: "Check your typing speed against typists around the world. See how your WPM ranks globally and challenge yourself to climb higher on the leaderboard.",
    },
    {
      icon: <FaSun className="text-primary fs-2 mb-3" />,
      title: "Light & Dark Mode",
      desc: "Comfortable UI with light and dark theme options. Practice typing free online any time of day without eye strain — your eyes will thank you.",
    },
  ];

  const steps = [
    {
      icon: <FaPlayCircle className="text-primary fs-3 mb-3" />,
      title: "1. Start the Free Typing Test",
      desc: "Visit TypingSpeedCheck.com and launch your free WPM test online — no signup, no download, just start typing immediately.",
    },
    {
      icon: <FaStopwatch className="text-primary fs-3 mb-3" />,
      title: "2. Type and Check Your Speed",
      desc: "Type the displayed text while our tool tracks your WPM and accuracy live. Focus on accuracy first — speed follows naturally.",
    },
    {
      icon: <FaTachometerAlt className="text-primary fs-3 mb-3" />,
      title: "3. Get Instant WPM Results",
      desc: "See your typing speed in words per minute, accuracy percentage, and error breakdown instantly at the end of each test.",
    },
    {
      icon: <FaChartPie className="text-primary fs-3 mb-3" />,
      title: "4. Improve Typing Speed Over Time",
      desc: "Monitor your WPM history and use our structured typing practice free online to improve your typing speed week by week.",
    },
  ];

  const newFeatures = [
    {
      icon: <BsSpeedometer />,
      title: "Real-Time WPM Tracker",
      description: "Check your typing speed live as you type — see words per minute update in real time.",
    },
    {
      icon: <BsGraphUp />,
      title: "Accuracy Tracking",
      description: "Detect typing mistakes instantly and build the precision needed to improve your WPM score.",
    },
    {
      icon: <BsGear />,
      title: "Multiple Test Modes",
      description: "Choose time-based or word-count typing speed tests to match your practice goals.",
    },
    {
      icon: <BsBarChart />,
      title: "Typing Progress History",
      description: "Track how your typing speed and accuracy improve over time with detailed progress reports.",
    },
  ];

  export { features, steps, newFeatures }