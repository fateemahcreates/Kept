
import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { ArrowLeft, ArrowRight, LoaderCircle } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { gsap } from "gsap";

import { getCapsules, updateCapsule } from "../services/capsules";
import type { Capsule } from "../services/capsules";
import "../styles/RecipientStepPage.css";

export default function RecipientStepPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const pageRef = useRef<HTMLElement>(null);

  const [capsule, setCapsule] = useState<Capsule | null>(null);
  const [recipientName, setRecipientName] = useState("");
  const [greeting, setGreeting] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!pageRef.current) return;

    const context = gsap.context(() => {
      gsap.from(".recipient-reveal", {
        opacity: 0,
        y: 18,
        duration: 0.7,
        stagger: 0.12,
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
        setRecipientName(currentCapsule.recipient_name || "");
        setGreeting(currentCapsule.recipient_greeting || "");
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

    setIsSaving(true);
    setError("");

    try {
      await updateCapsule(id, {
        recipient_name: recipientName.trim(),
        recipient_greeting: greeting.trim(),
      });

      navigate(`/studio/capsules/${id}/occasion`);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to save the recipient details.",
      );
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <main className="recipient-step-page" ref={pageRef}>
      <header className="recipient-step-topbar recipient-reveal">
        <button
          className="recipient-back-button"
          type="button"
          onClick={() => navigate("/studio/capsules/new")}
        >
          <ArrowLeft size={17} />
          <span>Back</span>
        </button>

        <span className="recipient-step-wordmark">KEPT</span>
        <span className="recipient-step-counter">02 / 05</span>
      </header>

      <section className="recipient-step-content">
        <div className="recipient-step-intro recipient-reveal">
          <span className="recipient-step-eyebrow">THE PERSON BEHIND THE STORY</span>

          <h1>
            Who are you
            <br />
            <em>keeping this for?</em>
          </h1>

          <p>
            Every keepsake has someone at its heart.
            Let's make this one feel like it belongs to them.
          </p>
        </div>

        {isLoading ? (
          <p className="recipient-feedback" role="status">
            Gathering your keepsake...
          </p>
        ) : error && !capsule ? (
          <div className="recipient-error-panel" role="alert">
            <p>{error}</p>
            <button type="button" onClick={() => navigate("/studio/capsules")}>
              Back to My Capsules
            </button>
          </div>
        ) : (
          <form
            className="recipient-step-form recipient-reveal"
            onSubmit={handleSubmit}
          >
            <div className="recipient-capsule-context">
              <span>THIS KEEPSAKE IS CALLED</span>
              <strong>{capsule?.title}</strong>
            </div>

            <div className="recipient-step-field">
              <label htmlFor="recipient-step-name">
                Their name
              </label>
              <input
                id="recipient-step-name"
                type="text"
                value={recipientName}
                onChange={(event) => setRecipientName(event.target.value)}
                placeholder="The name you call them"
                maxLength={200}
                required
                autoFocus
              />
            </div>

            <div className="recipient-step-field">
              <label htmlFor="recipient-step-greeting">
                What would you like them to hear first?
                <span>Optional</span>
              </label>
              <textarea
                id="recipient-step-greeting"
                value={greeting}
                onChange={(event) => setGreeting(event.target.value)}
                placeholder="A little note before they begin..."
                rows={4}
              />
              <span className="recipient-field-hint">
                A few words can make the whole experience feel personal.
              </span>
            </div>

            {error && (
              <p className="recipient-inline-error" role="alert">
                {error}
              </p>
            )}

            <footer className="recipient-step-footer">
              <button
                className="recipient-save-button"
                type="submit"
                disabled={isSaving || !recipientName.trim()}
              >
                {isSaving ? (
                  <>
                    <LoaderCircle className="recipient-loading-icon" size={17} />
                    Saving...
                  </>
                ) : (
                  <>
                    Continue
                    <ArrowRight size={17} />
                  </>
                )}
              </button>
              <span>Your words are saved with this capsule.</span>
            </footer>
          </form>
        )}
      </section>
    </main>
  );
}
