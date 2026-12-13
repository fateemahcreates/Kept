
import { useEffect, useState, type FormEvent } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CalendarDays,
  MapPin,
  Plus,
  RefreshCw,
  Sparkles,
} from "lucide-react";

import { getCapsules } from "../services/capsules";
import type { Capsule } from "../services/capsules";
import {
  createMemory,
  getMemories,
  updateMemory,
  type Memory,
  type MemoryType,
} from "../services/memories";

import "../styles/MemoryStudioPage.css";

const memoryTypes: {
  value: MemoryType;
  label: string;
  description: string;
}[] = [
  {
    value: "memory",
    label: "A memory",
    description: "A photo, a story, a moment worth keeping.",
  },
  {
    value: "letter",
    label: "A letter",
    description: "Words you want someone to hold on to.",
  },
  {
    value: "voice",
    label: "A voice",
    description: "A spoken message or familiar voice.",
  },
  {
    value: "moment",
    label: "A moment",
    description: "A video worth returning to.",
  },
  {
    value: "soundtrack",
    label: "A soundtrack",
    description: "A song and the story behind it.",
  },
  {
    value: "place",
    label: "A place",
    description: "Somewhere that means something to you.",
  },
  {
    value: "future_memory",
    label: "A future memory",
    description: "Something to discover at a later date.",
  },
  {
    value: "open_when",
    label: "Open when",
    description: "A keepsake for a particular moment.",
  },
];

export default function MemoryStudioPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [capsule, setCapsule] = useState<Capsule | null>(null);
  const [memories, setMemories] = useState<Memory[]>([]);
  const [type, setType] = useState<MemoryType>("memory");
  const [title, setTitle] = useState("");
  const [story, setStory] = useState("");
  const [occurredOn, setOccurredOn] = useState("");
  const [placeName, setPlaceName] = useState("");

  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  async function loadPage() {
    if (!id) {
      setError("This capsule could not be identified.");
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      const [capsulesData, memoriesData] = await Promise.all([
        getCapsules(),
        getMemories(id),
      ]);

      const selectedCapsule = capsulesData.find(
        (item) => item.id === id,
      );

      if (!selectedCapsule) {
        setError("This capsule could not be found in your collection.");
        return;
      }

      setCapsule(selectedCapsule);
      setMemories(memoriesData);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to open this Memory Studio.",
      );
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    void loadPage();
  }, [id]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!id || !title.trim()) {
      setError("Please give this memory a title.");
      return;
    }

    setIsSaving(true);
    setError("");
    setNotice("");

    try {
      const savedMemory = await createMemory({
        capsule: id,
        type,
        title: title.trim(),
        story: story.trim(),
        occurred_on: occurredOn || null,
        place_name: placeName.trim(),
      });

      setMemories((current) =>
        [...current, savedMemory].sort(
          (a, b) => a.order - b.order,
        ),
      );

      setTitle("");
      setStory("");
      setOccurredOn("");
      setPlaceName("");
      setType("memory");
      setNotice("Your memory has been safely added to this capsule.");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to save your memory.",
      );
    } finally {
      setIsSaving(false);
    }
  }

  if (isLoading) {
    return (
      <section className="kept-memory-page">
        <p role="status">Opening your memory room...</p>
      </section>
    );
  }

  if (error && !capsule) {
    return (
      <section className="kept-memory-page">
        <button
          className="kept-memory-back"
          type="button"
          onClick={() => navigate("/studio/capsules")}
        >
          <ArrowLeft size={16} />
          Back to My Capsules
        </button>
        <div className="kept-memory-error" role="alert">
          <p>{error}</p>
          <button type="button" onClick={() => void loadPage()}>
            <RefreshCw size={15} />
            Try again
          </button>
        </div>
      </section>
    );
  }

  if (!capsule) return null;

  return (
    <section className="kept-memory-page">
      <button
        className="kept-memory-back"
        type="button"
        onClick={() => navigate("/studio/capsules")}
      >
        <ArrowLeft size={16} />
        My Capsules
      </button>

      <header className="kept-memory-header">
        <p className="kept-memory-eyebrow">
          THE MAKING OF A KEEPSAKE
        </p>

        <h1>
          The memories
          <br />
          <em>that make it yours.</em>
        </h1>

        <p className="kept-memory-intro">
          Gather the little things, the important things, and
          everything you never want to forget.
        </p>

        <div className="kept-memory-capsule-label">
          <BookOpen size={16} />
          <span>
            Adding memories to <strong>{capsule.title}</strong>
          </span>
        </div>
      </header>

      <div className="kept-memory-layout">
        <section className="kept-memory-form-panel">
          <div className="kept-memory-section-heading">
            <span className="kept-memory-number">01</span>
            <div>
              <h2>Add a keepsake</h2>
              <p>Start with one thing worth remembering.</p>
            </div>
          </div>

          <form className="kept-memory-form" onSubmit={handleSubmit}>
            <fieldset className="kept-memory-types">
              <legend>What are you keeping?</legend>

              <div className="kept-memory-type-grid">
                {memoryTypes.map((item) => (
                  <button
                    className={`kept-memory-type ${
                      type === item.value ? "is-selected" : ""
                    }`}
                    type="button"
                    key={item.value}
                    aria-pressed={type === item.value}
                    onClick={() => setType(item.value)}
                  >
                    <span className="kept-memory-type-name">
                      {item.label}
                    </span>
                    <span className="kept-memory-type-description">
                      {item.description}
                    </span>
                  </button>
                ))}
              </div>
            </fieldset>

            <label className="kept-memory-field">
              <span>Give this memory a name</span>
              <input
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                maxLength={200}
                placeholder="The afternoon we got lost..."
                required
              />
            </label>

            <label className="kept-memory-field">
              <span>The story behind it</span>
              <textarea
                value={story}
                onChange={(event) => setStory(event.target.value)}
                rows={5}
                placeholder="What happened? What do you want them to remember?"
              />
            </label>

            <div className="kept-memory-field-row">
              <label className="kept-memory-field">
                <span>
                  <CalendarDays size={14} />
                  When did it happen?
                </span>
                <input
                  type="date"
                  value={occurredOn}
                  onChange={(event) =>
                    setOccurredOn(event.target.value)
                  }
                />
              </label>

              <label className="kept-memory-field">
                <span>
                  <MapPin size={14} />
                  Where was it?
                </span>
                <input
                  value={placeName}
                  onChange={(event) => setPlaceName(event.target.value)}
                  maxLength={255}
                  placeholder="A place you remember"
                />
              </label>
            </div>

            {error && (
              <p className="kept-memory-form-message is-error" role="alert">
                {error}
              </p>
            )}

            {notice && (
              <p className="kept-memory-form-message is-success" role="status">
                {notice}
              </p>
            )}

            <button
              className="kept-memory-save"
              type="submit"
              disabled={isSaving}
            >
              {isSaving ? (
                "Saving your memory..."
              ) : (
                <>
                  <Plus size={17} />
                  Keep this memory
                </>
              )}
            </button>
          </form>
        </section>

        <aside className="kept-memory-collection">
          <div className="kept-memory-section-heading">
            <span className="kept-memory-number">02</span>
            <div>
              <h2>Your collection</h2>
              <p>
                {memories.length}{" "}
                {memories.length === 1 ? "memory" : "memories"} kept so far
              </p>
            </div>
          </div>

          {memories.length === 0 ? (
            <div className="kept-memory-empty">
              <div className="kept-memory-empty-mark">
                <Sparkles size={24} strokeWidth={1.3} />
              </div>
              <h3>A little room for a lot of meaning.</h3>
              <p>
                Your first keepsake will find its place here once you save it.
              </p>
            </div>
          ) : (
            <div className="kept-memory-list">
              {memories.map((memory, index) => (
                <article className="kept-memory-item" key={memory.id}>
                  <span className="kept-memory-item-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="kept-memory-item-copy">
                    <span className="kept-memory-item-type">
                      {memoryTypes.find((item) => item.value === memory.type)
                        ?.label ?? memory.type}
                    </span>
                    <h3>{memory.title}</h3>
                    {memory.story && <p>{memory.story}</p>}
                    {(memory.occurred_on || memory.place_name) && (
                      <div className="kept-memory-item-meta">
                        {memory.occurred_on && (
                          <span>{memory.occurred_on}</span>
                        )}
                        {memory.place_name && (
                          <span>
                            <MapPin size={12} />
                            {memory.place_name}
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}

          <button
            className="kept-memory-continue"
            type="button"
            onClick={() =>
              navigate(`/studio/capsules/${capsule.id}/world`)
            }
          >
            Return to your world
            <ArrowRight size={16} />
          </button>
        </aside>
      </div>
    </section>
  );
}
