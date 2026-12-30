
import { useEffect } from "react";
import "../styles/ReelsPhone.css";

const reels = [
  "https://www.instagram.com/reel/DdX6HTgRWB3/",
  "https://www.instagram.com/reel/Ddak7EbtjAc/",
  "https://www.instagram.com/reel/Ddp71gKBcVX/",
  "https://www.instagram.com/reel/DdIbpaPwX4r/",
  "https://www.instagram.com/reel/Ddk9SmYBuhf/",
  "https://www.instagram.com/reel/DdloHSeujz0/",
  "https://www.instagram.com/reel/DdsdOlaN4JU/",
  "https://www.instagram.com/reel/DYTOSnqJndr/",
];

declare global {
  interface Window {
    instgrm?: {
      Embeds?: {
        process: () => void;
      };
    };
  }
}

export default function ReelsPhone() {
  useEffect(() => {
    const scriptSrc = "https://www.instagram.com/embed.js";

    const processEmbeds = () => {
      window.instgrm?.Embeds?.process();
    };

    let script = document.querySelector<HTMLScriptElement>(
      `script[src="${scriptSrc}"]`
    );

    if (!script) {
      script = document.createElement("script");
      script.src = scriptSrc;
      script.async = true;
      script.onload = processEmbeds;
      document.body.appendChild(script);
    } else if (window.instgrm?.Embeds) {
      processEmbeds();
    } else {
      script.addEventListener("load", processEmbeds, { once: true });
    }

    return () => {
      script?.removeEventListener("load", processEmbeds);
    };
  }, []);

  return (
    <section className="reels-section">
      <div className="reels-heading">
        <span className="reels-eyebrow">
          ✦ A little peek into my camera roll
        </span>

        <h2>
          A little <span>doomscrolling</span> sesh
        </h2>

        <p>
          Take a scroll through some of the things I've
          created, captured and shared!
        </p>
      </div>

      <div className="reels-phone">
        <div className="phone-top">
          <div className="phone-camera" />
          <span>jessie's world</span>
          <span className="phone-live-dot">●</span>
        </div>

        <div className="phone-screen">
          <div className="reels-feed">
            {reels.map((url, index) => (
              <div className="reel-item" key={url}>
                <div className="reel-number">
                  REEL 0{index + 1}
                </div>

                <blockquote
                  className="instagram-media"
                  data-instgrm-permalink={url}
                  data-instgrm-version="14"
                  style={{
                    background: "#FFF",
                    border: 0,
                    borderRadius: "12px",
                    margin: "0 auto",
                    maxWidth: "100%",
                    minWidth: "0",
                    padding: 0,
                    width: "100%",
                  }}
                >
                  <a href={url} target="_blank" rel="noreferrer">
                    View this Reel on Instagram
                  </a>
                </blockquote>
              </div>
            ))}
          </div>
        </div>

        <div className="phone-bottom">
          <div className="phone-home-indicator" />
        </div>
      </div>

      <a
        className="reels-instagram-link"
        href="https://www.instagram.com/"
        target="_blank"
        rel="noreferrer"
      >
        Find me on Instagram ↗
      </a>

      <div className="reels-decoration reels-decoration-one">✳</div>
      <div className="reels-decoration reels-decoration-two">♡</div>
    </section>
  );
}
