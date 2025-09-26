import React from "react";

export default function LogoAnimated() {
  return (
    <div className="wrapper">
      <style>{`
        .wrapper {
          background: #0c0c0c;
          display: flex;
          justify-content: center;
          align-items: center;
          height: 100vh;
          color: #e6d5b8;
          font-family: Georgia, serif;
        }
        .logo {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
        }
        .circle {
          width: 260px;
          height: 260px;
          border: 8px solid #444;
          border-radius: 50%;
          position: relative;
          display: flex;
          justify-content: center;
          align-items: center;
          margin-bottom: 20px;
        }
        .camera {
          width: 90px;
          height: 50px;
          background: #222;
          position: relative;
          border-radius: 6px;
        }
        .lens {
          position: absolute;
          right: -30px;
          top: 10px;
          width: 40px;
          height: 30px;
          background: #333;
          border-radius: 4px;
        }
        .reel {
          width: 40px;
          height: 40px;
          background: #333;
          border-radius: 50%;
          position: absolute;
          top: -30px;
          border: 4px solid #555;
          animation: spin 4s linear infinite;
        }
        .reel.left { left: -10px; }
        .reel.right { left: 30px; }

        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        .light {
          width: 30px;
          height: 30px;
          background: #222;
          border-radius: 4px;
          position: absolute;
          top: 20px;
          overflow: visible;
        }
        .light.left { left: -70px; transform: rotate(-20deg); }
        .light.right { right: -70px; transform: rotate(20deg); }

        .glow {
          position: absolute;
          top: 0;
          left: 100%;
          width: 50px;
          height: 20px;
          background: radial-gradient(circle at left, #fff6 0%, transparent 80%);
          animation: pulse 2s ease-in-out infinite;
        }

        @keyframes pulse {
          0%, 100% { opacity: 0.2; transform: scaleX(1); }
          50% { opacity: 1; transform: scaleX(1.2); }
        }

        .live {
          position: absolute;
          top: -40px;
          background: #222;
          color: #fff;
          font-family: sans-serif;
          font-weight: bold;
          padding: 6px 14px;
          border: 2px solid #fff;
          border-radius: 4px;
          font-size: 14px;
          letter-spacing: 1px;
          animation: flicker 1.5s infinite alternate;
        }

        @keyframes flicker {
          0% { opacity: 1; }
          50% { opacity: 0.7; }
          100% { opacity: 1; }
        }

        .title {
          font-size: 28px;
          font-weight: 600;
          font-style: italic;
          margin-top: 10px;
        }
        .subtitle {
          font-size: 18px;
          margin-top: 4px;
        }
      `}</style>

      <div className="logo">
        <div className="circle">
          <div className="live">LIVE</div>
          <div className="camera">
            <div className="lens"></div>
            <div className="reel left"></div>
            <div className="reel right"></div>
          </div>
          <div className="light left">
            <div className="glow"></div>
          </div>
          <div className="light right">
            <div className="glow"></div>
          </div>
        </div>
        <div className="title">Highlander</div>
        <div className="subtitle">Main Stage</div>
      </div>
    </div>
  );
}
