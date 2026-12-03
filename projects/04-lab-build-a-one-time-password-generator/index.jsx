const { useState, useEffect, useRef } = React;

const getRandomSixDigits = () => {
  let result = "";
  for (let i = 0; i < 6; i++) {
    const randomDigit = Math.floor(Math.random() * 10);
    result += String(randomDigit);
  }
  return result;
};

export const OTPGenerator = () => {
  const [countdown, setCountdown] = useState(0);
  const [otp, setOtp] = useState(null);

  const handleClick = () => {
    setOtp(getRandomSixDigits());
    setCountdown(5);
  };

  useEffect(() => {
    if (countdown > 0) {
      const timeoutId = setTimeout(() => {
        setCountdown((countdown) => countdown - 1);
      }, 1000);
      return () => clearTimeout(timeoutId);
    }
  });

  const otpStyle = {
    color: "currentColor",
    fontSize: "1.75em",
    letterSpacing: "0.1em",
  };

  return (
    <div className="container">
      <h1 id="otp-title">OTP Generator</h1>
      <h2 id="otp-display" style={otp && otpStyle}>
        {otp ? otp : "Click 'Generate OTP' to get a code"}
      </h2>
      <p id="otp-timer" aria-live="polite">
        {(otp &&
          (countdown > 0
            ? `Expires in: ${countdown} seconds`
            : "OTP expired. Click the button to generate a new OTP.")) ||
          ""}
      </p>
      <button
        id="generate-otp-button"
        onClick={handleClick}
        disabled={countdown > 0}
      >
        Generate OTP
      </button>
    </div>
  );
};
