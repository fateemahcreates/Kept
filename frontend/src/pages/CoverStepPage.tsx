
import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, ImagePlus, LoaderCircle, X } from "lucide-react";
import { gsap } from "gsap";

import { uploadCoverImage } from "../services/media";
import { saveCapsuleCover } from "../services/capsules";
import "../styles/CoverStepPage.css";

export default function CoverStepPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const pageRef = useRef<HTMLElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    if (!pageRef.current) return;

    const context = gsap.context(() => {
      gsap.from(".cover-step-reveal", {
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
    if (!selectedFile) {
      setPreviewUrl("");
      return;
    }

    const objectUrl = URL.createObjectURL(selectedFile);
    setPreviewUrl(objectUrl);

    return () => URL.revokeObjectURL(objectUrl);
  }, [selectedFile]);

  function handleFileChange(
    event: React.ChangeEvent<HTMLInputElement>,
  ) {
    const file = event.target.files?.[0];

    setError("");
    setSuccess("");

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please choose an image file.");
      event.target.value = "";
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setError("Your image must be 10 MB or smaller.");
      event.target.value = "";
      return;
    }

    setSelectedFile(file);
  }

  function removeImage() {
    setSelectedFile(null);
    setError("");
    setSuccess("");

    if (inputRef.current) {
      inputRef.current.value = "";
    }
  }

  async function handleSaveCover() {
    if (!id) {
      setError("The capsule ID is missing. Please return to your capsule.");
      return;
    }

    if (!selectedFile) {
      setError("Choose an image before saving your cover.");
      return;
    }

    setIsSaving(true);
    setError("");
    setSuccess("");

    try {
      const uploadedAsset = await uploadCoverImage(selectedFile);

      await saveCapsuleCover(id, uploadedAsset.id);

      setSuccess("Your cover has been saved.");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong while saving your cover.",
      );
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <main className="cover-step-page" ref={pageRef}>
      <header className="cover-step-topbar cover-step-reveal">
        <button
          className="cover-back-button"
          type="button"
          onClick={() => navigate("/studio")}
        >
          <ArrowLeft size={17} />
          <span>Back to studio</span>
        </button>

        <span className="cover-step-wordmark">KEPT</span>

        <span className="cover-step-counter">04 / 05</span>
      </header>

      <section className="cover-step-content">
        <div className="cover-step-intro cover-step-reveal">
          <span className="cover-step-eyebrow">
            THE BEGINNING OF THE FEELING
          </span>

          <h1>
            Give your keepsake
            <br />
            <em>a face.</em>
          </h1>

          <p>
            Choose a photograph that feels like this story.
            Something familiar, meaningful, or simply beautiful.
          </p>
        </div>

        <div className="cover-step-workspace cover-step-reveal">
          <div className="cover-image-column">
            <div className={`cover-image-stage ${previewUrl ? "has-image" : ""}`}>
              {previewUrl ? (
                <>
                  <img
                    className="cover-image-preview"
                    src={previewUrl}
                    alt="Preview of your selected keepsake cover"
                  />

                  <button
                    className="cover-remove-image"
                    type="button"
                    onClick={removeImage}
                    aria-label="Remove selected image"
                  >
                    <X size={17} />
                  </button>
                </>
              ) : (
                <button
                  className="cover-upload-prompt"
                  type="button"
                  onClick={() => inputRef.current?.click()}
                >
                  <span className="cover-upload-icon">
                    <ImagePlus size={24} strokeWidth={1.4} />
                  </span>

                  <span className="cover-upload-title">
                    A picture worth keeping
                  </span>

                  <span className="cover-upload-description">
                    Choose a photograph from your device
                  </span>

                  <span className="cover-upload-action">
                    Choose an image <ArrowRight size={15} />
                  </span>
                </button>
              )}
            </div>

            <div className="cover-image-caption">
              <span>
                {selectedFile ? selectedFile.name : "YOUR COVER PHOTOGRAPH"}
              </span>

              <span>
                {selectedFile
                  ? `${(selectedFile.size / (1024 * 1024)).toFixed(2)} MB`
                  : "JPG, PNG, WEBP"}
              </span>
            </div>

            <input
              ref={inputRef}
              className="cover-file-input"
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif"
              onChange={handleFileChange}
            />
          </div>

          <aside className="cover-guidance">
            <span className="cover-guidance-number">A LITTLE NOTE</span>

            <h2>There is no perfect picture.</h2>

            <p>
              It could be a place you both love, a moment you almost
              forgot, or a photograph that says everything without words.
            </p>

            <div className="cover-handwritten-note">
              It only has to mean something.
            </div>

            <div className="cover-guidance-divider" />

            <p className="cover-file-guidance">
              Use an image up to 10 MB. You can change your cover later.
            </p>
          </aside>
        </div>

        {error && (
          <p className="cover-feedback cover-feedback-error" role="alert">
            {error}
          </p>
        )}

        {success && (
  <div className="cover-next-step">
    <p
      className="cover-feedback cover-feedback-success"
      role="status"
    >
      {success}
    </p>

    <button
      className="cover-primary-button"
      type="button"
      onClick={() => navigate(`/studio/capsules/${id}/world`)}
    >
      Choose your world
      <ArrowRight size={17} />
    </button>
  </div>
)}

        <footer className="cover-step-footer cover-step-reveal">
          <button
            className="cover-secondary-button"
            type="button"
            onClick={() => navigate("/studio")}
          >
            Save for later
          </button>

          <button
            className="cover-primary-button"
            type="button"
            onClick={handleSaveCover}
            disabled={!selectedFile || isSaving}
          >
            {isSaving ? (
              <>
                <LoaderCircle className="cover-loading-icon" size={17} />
                Saving your cover…
              </>
            ) : (
              <>
                Save cover
                <ArrowRight size={17} />
              </>
            )}
          </button>
        </footer>
      </section>
    </main>
  );
}