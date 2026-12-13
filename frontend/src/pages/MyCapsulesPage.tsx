
import { useEffect, useState } from "react";
import { Archive, ArrowRight, Plus, RefreshCw } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { getCapsules } from "../services/capsules";
import type { Capsule } from "../services/capsules";
import "../styles/MyCapsulesPage.css";

export default function MyCapsulesPage() {
  const navigate = useNavigate();

  const [capsules, setCapsules] = useState<Capsule[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadCapsules() {
    setIsLoading(true);
    setError("");

    try {
      const data = await getCapsules();
      setCapsules(data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to load your capsules.",
      );
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    void loadCapsules();
  }, []);

  return (
    <section className="kept-page">
      <header>
        <p className="kept-eyebrow">YOUR COLLECTION</p>
        <h1>My Capsules</h1>
        <p>
          Every little thing you have chosen to keep, all in one place.
        </p>
      </header>

      <div className="kept-capsules-toolbar">
        <span>
          {capsules.length} {capsules.length === 1 ? "capsule" : "capsules"}
        </span>

        <button
          type="button"
          onClick={() => navigate("/studio/capsules/new")}
        >
          <Plus size={16} />
          Create a capsule
        </button>
      </div>

      {isLoading && (
        <p role="status">Gathering your keepsakes...</p>
      )}

      {!isLoading && error && (
        <div role="alert">
          <p>{error}</p>
          <button type="button" onClick={() => void loadCapsules()}>
            <RefreshCw size={15} />
            Try again
          </button>
        </div>
      )}

      {!isLoading && !error && capsules.length === 0 && (
        <div className="kept-capsules-empty">
          <Archive size={28} strokeWidth={1.3} />
          <h2>Your collection starts here.</h2>
          <p>
            Create your first capsule and give a memory somewhere to belong.
          </p>
          <button
            type="button"
            onClick={() => navigate("/studio/capsules/new")}
          >
            Make your first capsule
            <ArrowRight size={16} />
          </button>
        </div>
      )}

      {!isLoading && !error && capsules.length > 0 && (
        <div className="kept-capsules-list">
          {capsules.map((capsule) => (
            <article className="kept-capsule-row" key={capsule.id}>
              <div className="kept-capsule-mark">
                <Archive size={21} strokeWidth={1.3} />
              </div>

              <div className="kept-capsule-details">
                <h2>{capsule.title}</h2>
                <p>For {capsule.recipient_name}</p>
                <span>
                  {capsule.occasion || "A personal keepsake"}
                </span>
              </div>

              <span className={`kept-capsule-status status-${capsule.status}`}>
                {capsule.status}
              </span>

              
<div className="kept-capsule-actions">
  <button
    type="button"
    className="kept-capsule-memories-button"
    onClick={() =>
      navigate(`/studio/capsules/${capsule.id}/memories`)
    }
  >
    Memories
  </button>

  <button
    type="button"
    aria-label={`Continue editing ${capsule.title}`}
    onClick={() =>
      navigate(`/studio/capsules/${capsule.id}/cover`)
    }
  >
    <ArrowRight size={18} />
  </button>
</div>

            </article>
          ))}
        </div>
      )}
    </section>
  );
}
