
import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CalendarHeart,
  Check,
  LoaderCircle,
} from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { gsap } from "gsap";

import { getCapsules, updateCapsule } from "../services/capsules";
import type { Capsule } from "../services/capsules";
import "../styles/OccasionStepPage.css";

const OCCASIONS = [
  { name: "Birthday", note: "For their special day", mark: "01" },
  { name: "Anniversary", note: "A story you share", mark: "02" },
  { name: "Just because", note: "No reason needed", mark: "03" },
  { name: "A milestone", note: "A moment worth keeping", mark: "04" },
  { name: "Thank you", note: "For all they've done", mark: "05" },
  { name: "A new beginning", note: "For what comes next", mark: "06" },
  { name: "Other", note: "Something of your own", mark: "07" },
];

export default function OccasionStepPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const pageRef = useRef<HTMLElement>(null);

  const [capsule, setCapsule] = useState<Capsule | null>(null);
  const [occasion, setOccasion] = useState("");
  const [customOccasion, setCustomOccasion] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!pageRef.current) return;

    const context = gsap.context(() => {
      gsap.from(".occasion-reveal", {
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

    async function loadCapsule() {
      if (!id) {
        setError("The capsule ID is missing. Return to your studio and try again.");
        setIsLoading(false);
        return;
      }

      try {
        const capsules = await getCapsules();
        const currentCapsule = capsules.find((item) => item.id === id);

        if (!currentCapsule) {
          throw new Error("This capsule could not be found in your collection.");
        }

        if (cancelled) return;

        setCapsule(currentCapsule);

        const savedOccasion = currentCapsule.occasion || "";
        const isPreset = OCCASIONS.some(
          (item) => item.name === savedOccasion && item.name !== "Other",
        );

        if (isPreset) {
          setOccasion(savedOccasion);
        } else if (savedOccasion) {
          setOccasion("Other");
          setCustomOccasion(savedOccasion);
        }
      } catch (err) {
        if (cancelled) return;
        setError(
          err instanceof Error
            ? err.message
            : "Unable to load this capsule.",
        );
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }

    void loadCapsule();

    return () => {
      cancelled = true;
    };
  }, [id]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!id) {
      setError("The capsule ID is missing.");
      return;
    }

    const selectedOccasion =
      occasion === "Other" ? customOccasion.trim() : occasion;

    if (!selectedOccasion) {
      setError("Please choose an occasion or enter your own.");
      return;
    }

    setIsSaving(true);
    setError("");

    try {
      await updateCapsule(id, { occasion: selectedOccasion });
      navigate(`/studio/capsules/${id}/cover`);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to save the occasion. Please try again.",
      );
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <main className="occasion-step-page" ref={pageRef}>
      <header className="occasion-step-topbar">
        <Link
          to={id ? `/studio/capsules/${id}/recipient` : "/studio/capsules"}
          className="occasion-back-button"
        >
          <ArrowLeft size={16} strokeWidth={1.5} />
          <span>Previous step</span>
        </Link>

        <span className="occasion-step-wordmark">KEPT</span>

        <span className="occasion-step-counter">03 / 05</span>
      </header>

      <section className="occasion-step-content">
        <div className="occasion-step-intro occasion-reveal">
          <span className="occasion-step-eyebrow">
            <CalendarHeart size={13} strokeWidth={1.6} />
            THE REASON BEHIND IT
          </span>

          <h1>
            What are we
            <br />
            <em>celebrating?</em>
          </h1>

          <p>
            Some moments call for a keepsake. Others simply become special
            because you chose to remember them.
          </p>
        </div>

        {isLoading ? (
          <div className="occasion-feedback" role="status">
            <LoaderCircle
              size={19}
              className="occasion-loading-icon"
            />
            <span>Opening your keepsake...</span>
          </div>
        ) : error && !capsule ? (
          <div className="occasion-error-panel" role="alert">
            <p>{error}</p>
            <button type="button" onClick={() => navigate("/studio/capsules")}>
              Return to My Capsules
            </button>
          </div>
        ) : (
          <>
            {capsule && (
              <div className="occasion-capsule-context occasion-reveal">
                <span>YOUR KEEPSAKE</span>
                <strong>{capsule.title}</strong>
                <span>Made for {capsule.recipient_name || "your recipient"}</span>
              </div>
            )}

            <form
              className="occasion-step-form"
              onSubmit={handleSubmit}
            >
              <div className="occasion-choice-heading occasion-reveal">
                <span>01</span>
                <p>Choose what feels right.</p>
              </div>

              <div className="occasion-choice-list">
                {OCCASIONS.map((item) => {
                  const selected = occasion === item.name;

                  return (
                    <button
                      key={item.name}
                      type="button"
                      className={`occasion-choice occasion-reveal ${
                        selected ? "is-selected" : ""
                      }`}
                      onClick={() => {
                        setOccasion(item.name);
                        setError("");
                      }}
                      aria-pressed={selected}
                    >
                      <span className="occasion-choice-mark">{item.mark}</span>

                      <span className="occasion-choice-copy">
                        <strong>{item.name}</strong>
                        <span>{item.note}</span>
                      </span>

                      <span className="occasion-choice-check">
                        {selected && <Check size={15} strokeWidth={2} />}
                      </span>
                    </button>
                  );
                })}
              </div>

              {occasion === "Other" && (
                <div className="occasion-custom-field occasion-reveal">
                  <label htmlFor="custom-occasion">
                    What would you call this occasion?
                  </label>
                  <input
                    id="custom-occasion"
                    type="text"
                    value={customOccasion}
                    onChange={(event) => {
                      setCustomOccasion(event.target.value);
                      setError("");
                    }}
                    placeholder="Give this moment a name"
                    maxLength={200}
                    required
                    autoFocus
                  />
                </div>
              )}

              {error && (
                <p className="occasion-inline-error" role="alert">
                  {error}
                </p>
              )}

              <footer className="occasion-step-footer occasion-reveal">
                <button
                  type="submit"
                  className="occasion-continue-button"
                  disabled={isSaving || !occasion}
                >
                  <span>
                    {isSaving ? "Saving your choice..." : "Continue to the cover"}
                  </span>
                  {isSaving ? (
                    <LoaderCircle
                      size={16}
                      className="occasion-loading-icon"
                    />
                  ) : (
                    <ArrowRight size={17} strokeWidth={1.5} />
                  )}
                </button>

                <span>
                  This keepsake is yours to shape. You can revisit your choices.
                </span>
              </footer>
            </form>
          </>
        )}
      </section>
    </main>
  );
}
