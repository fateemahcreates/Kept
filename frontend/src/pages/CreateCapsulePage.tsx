
import { useState } from "react";
import type { FormEvent } from "react";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

import { createCapsule } from "../services/capsules";
import "../styles/CreateCapsulePage.css";

export default function CreateCapsulePage() {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [isCreating, setIsCreating] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setError("");
    setIsCreating(true);

    try {
      const capsule = await createCapsule({
        title,
        recipient_name: "",
        occasion: "",
      });

      navigate(`/studio/capsules/${capsule.id}/recipient`);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to create your capsule. Please try again.",
      );
    } finally {
      setIsCreating(false);
    }
  };

  return (
    <main className="create-capsule-page">
      <header className="create-capsule-header">
        <Link to="/studio" className="create-capsule-back">
          <ArrowLeft size={16} strokeWidth={1.5} />
          <span>Back to studio</span>
        </Link>

        <div className="create-capsule-progress">
          <span className="is-active">01</span>
          <span>Name it</span>
          <i />
          <span>02</span>
          <span>Who it's for</span>
          <i />
          <span>03</span>
          <span>Occasion</span>
        </div>

        <span className="create-capsule-mark">KEPT</span>
      </header>

      <section className="create-capsule-content">
        <div className="create-capsule-introduction">
          <span className="create-capsule-eyebrow">A new keepsake</span>

          <h1>
            Let's give it
            <br />
            <em>a name.</em>
          </h1>

          <p>
            Every KEPT begins with a little intention.
            Name this one something that feels like yours.
          </p>
        </div>

        <form className="create-capsule-form" onSubmit={handleSubmit}>
          <div className="create-capsule-field">
            <label htmlFor="capsule-title">
              What would you like to call it?
            </label>

            <input
              id="capsule-title"
              type="text"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="e.g. For the days we'll remember"
              maxLength={200}
              required
              autoFocus
            />
          </div>

          {error && (
            <p className="create-capsule-error" role="alert">
              {error}
            </p>
          )}

          <div className="create-capsule-actions">
            <button
              type="submit"
              className="create-capsule-submit"
              disabled={isCreating}
            >
              <span>
                {isCreating ? "Creating your keepsake..." : "Continue"}
              </span>

              {!isCreating && (
                <ArrowUpRight size={17} strokeWidth={1.5} />
              )}
            </button>

            <span className="create-capsule-note">
              You can change the details later.
            </span>
          </div>
        </form>
      </section>
    </main>
  );
}
