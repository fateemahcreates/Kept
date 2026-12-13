
import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check, LoaderCircle } from "lucide-react";
import { gsap } from "gsap";

import { getCapsules, updateCapsule } from "../services/capsules";
import { getThemes, type KeptTheme } from "../services/themes";
import "../styles/ChooseWorldPage.css";

export default function ChooseWorldPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const pageRef = useRef<HTMLElement>(null);

  const [themes, setThemes] = useState<KeptTheme[]>([]);
  const [selectedTheme, setSelectedTheme] = useState("");
  const [capsuleTitle, setCapsuleTitle] = useState("");
  const [recipientName, setRecipientName] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!pageRef.current) return;

    const context = gsap.context(() => {
      gsap.from(".world-step-reveal", {
        opacity: 0,
        y: 18,
        duration: 0.7,
        stagger: 0.1,
        ease: "power2.out",
      });
    }, pageRef);

    return () => context.revert();
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function loadPage() {
      if (!id) {
        setError("The capsule ID is missing.");
        setIsLoading(false);
        return;
      }

      try {
        const [allThemes, capsules] = await Promise.all([
          getThemes(),
          getCapsules(),
        ]);

        if (cancelled) return;

        const capsule = capsules.find((item) => item.id === id);

        if (!capsule) {
          setError("We couldn't find this capsule in your account.");
          return;
        }

        setThemes(allThemes);
        setCapsuleTitle(capsule.title);
        setRecipientName(capsule.recipient_name || "");
        setSelectedTheme(capsule.theme || "");
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to load your visual worlds.",
          );
        }
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }

    void loadPage();

    return () => {
      cancelled = true;
    };
  }, [id]);

  async function handleSave() {
    if (!id || !selectedTheme) {
      setError("Choose a world before continuing.");
      return;
    }

    setIsSaving(true);
    setError("");

    try {
      await updateCapsule(id, { theme: selectedTheme });
      navigate("/studio/capsules");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to save your chosen world.",
      );
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <main className="world-step-page" ref={pageRef}>
      <header className="world-step-topbar world-step-reveal">
        <button
          className="world-back-button"
          type="button"
          onClick={() =>
            navigate(`/studio/capsules/${id}/cover`)
          }
        >
          <ArrowLeft size={17} />
          <span>Back to cover</span>
        </button>

        <span className="world-step-wordmark">KEPT</span>
        <span className="world-step-counter">05 / 05</span>
      </header>

      <section className="world-step-content">
        <div className="world-step-intro world-step-reveal">
          <span className="world-step-eyebrow">
            THE WORLD AROUND YOUR STORY
          </span>

          <h1>
            Choose its
            <br />
            <em>world.</em>
          </h1>

          <p>
            Every story has a feeling of its own. Choose the
            atmosphere that feels right for the person and memory
            you're bringing together.
          </p>

          {capsuleTitle && (
            <p className="world-capsule-context">
              Creating <strong>{capsuleTitle}</strong>
              {recipientName ? ` for ${recipientName}` : ""}
            </p>
          )}
        </div>

        {isLoading ? (
          <div className="world-loading">
            <LoaderCircle className="world-loading-icon" size={22} />
            <p>Gathering your worlds…</p>
          </div>
        ) : (
          <>
            <div className="world-grid">
              {themes.map((theme, index) => {
                const palette = theme.config.palette;
                const isSelected = selectedTheme === theme.id;

                return (
                  <button
                    key={theme.id}
                    type="button"
                    className={`world-option world-step-reveal ${
                      isSelected ? "is-selected" : ""
                    }`}
                    onClick={() => setSelectedTheme(theme.id)}
                    aria-pressed={isSelected}
                    style={{
                      "--world-background":
                        palette?.background || "#F7F0E6",
                      "--world-surface":
                        palette?.surface || "#FFF9F1",
                      "--world-accent":
                        palette?.accent || "#762F3D",
                      "--world-text":
                        palette?.text || "#332722",
                      "--world-muted":
                        palette?.muted || "#9A8276",
                    } as React.CSSProperties}
                  >
                    <span className="world-preview">
                      <span className="world-preview-index">
                        0{index + 1}
                      </span>

                      <span className="world-preview-paper">
                        <span className="world-preview-kicker">
                          A STORY TO KEEP
                        </span>
                        <span className="world-preview-title">
                          {theme.name === "The Keepsake"
                            ? "Dear, always."
                            : theme.name === "Golden Hour"
                              ? "Those golden days."
                              : theme.name === "The Archive"
                                ? "Remember this."
                                : "A little wildflower."}
                        </span>
                        <span className="world-preview-line" />
                        <span className="world-preview-mark">
                          {theme.name === "Wildflower"
                            ? "✳"
                            : theme.name === "Golden Hour"
                              ? "☼"
                              : theme.name === "The Archive"
                                ? "⌁"
                                : "♡"}
                        </span>
                      </span>

                      {isSelected && (
                        <span className="world-selected-mark">
                          <Check size={16} />
                        </span>
                      )}
                    </span>

                    <span className="world-option-details">
                      <span className="world-option-name">
                        {theme.name}
                      </span>
                      <span className="world-option-description">
                        {theme.description}
                      </span>
                      <span className="world-option-action">
                        {isSelected ? "Selected" : "Choose this world"}
                        <ArrowRight size={15} />
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            {themes.length === 0 && !error && (
              <p className="world-feedback" role="status">
                No visual worlds are available yet.
              </p>
            )}
          </>
        )}

        {error && (
          <p className="world-feedback world-feedback-error" role="alert">
            {error}
          </p>
        )}

        <footer className="world-step-footer world-step-reveal">
          <button
            className="world-secondary-button"
            type="button"
            onClick={() => navigate("/studio/capsules")}
          >
            Save for later
          </button>

          <button
            className="world-primary-button"
            type="button"
            onClick={handleSave}
            disabled={isLoading || isSaving || !selectedTheme}
          >
            {isSaving ? (
              <>
                <LoaderCircle className="world-loading-icon" size={17} />
                Saving your world…
              </>
            ) : (
              <>
                Finish your keepsake
                <ArrowRight size={17} />
              </>
            )}
          </button>
        </footer>
      </section>
    </main>
  );
}
