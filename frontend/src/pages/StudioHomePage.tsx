
import "../styles/StudioHomePage.css";
import { ArrowUpRight, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";


export default function StudioHomePage() {

const navigate = useNavigate();
  return (
    <section className="studio-home">
      <header className="studio-topbar">
        <div className="studio-topbar-left">
          <span className="studio-eyebrow">Your private studio</span>
        </div>

        <button className="studio-text-button" type="button">
          <span>How KEPT works</span>
          <ArrowUpRight size={15} strokeWidth={1.5} />
        </button>
      </header>

      <main className="studio-home-content">
        <section className="studio-introduction">
          <div className="studio-introduction-copy">
            <p className="studio-greeting">Welcome back.</p>

            <h1>
              Your memories  
              <br />
              <em>Your story.</em>
            </h1>

            <p className="studio-introduction-description">
              A private place to gather the moments, words, photographs and
              little things you want someone to keep.
            </p>

            <button
  className="studio-create-button"
  onClick={() => navigate("/studio/capsules/new")}
>
              <span className="studio-create-icon">
                <Plus size={18} strokeWidth={1.5} />
              </span>

              <span>Create a new capsule</span>

              <ArrowUpRight
                className="studio-create-arrow"
                size={16}
                strokeWidth={1.5}
              />     DJMAL LV.
            </button>
          </div>

          <div className="studio-kept-object" aria-hidden="true">
            <div className="studio-object-note">
              <span className="studio-object-note-small">something</span>
              <span className="studio-object-note-large">to keep</span>
            </div>

            <div className="studio-object-stage">
              <div className="studio-object-shadow" />

                 CD
              <div className="studio-box">
                <div className="studio-box-lid">
                  <span>KEPT</span>
                </div>

                <div className="studio-box-body">
                  <div className="studio-box-ribbon" />

                  <div className="studio-box-seal">
                    K
                  </div>
                </div>
              </div>

              <div className="studio-object-paper">
                <span>for</span>
                <strong>someone</strong>
                <span>special</span>
              </div>
            </div>

            <p className="studio-object-caption">
              A place for the things
              <br />
              you don't want to lose.
            </p>
          </div>
        </section>

        <section className="studio-capsules-section">
          <div className="studio-section-heading">
            <div>
              <span className="studio-section-label">Your keepsakes</span>
              <h2>My Capsules</h2>
            </div>

            <button className="studio-view-button" type="button">
              <span>View all</span>
              <ArrowUpRight size={15} strokeWidth={1.5} />
            </button>
          </div>

          <div className="studio-empty-state">
            <div className="studio-empty-number">01</div>

            <div className="studio-empty-copy">
              <span className="studio-empty-kicker">Nothing here yet</span>

              <h3>Your first capsule starts here.</h3>

              <p>
                Create a little world for someone who matters to you. Add
                memories now, or let them unfold over time.
              </p>
            </div>

          <button
        className="studio-empty-action"
       onClick={() => navigate("/studio/capsules/new")}>
              <span>Start creating</span>
              <ArrowUpRight size={16} strokeWidth={1.5} />
            </button>
          </div>
        </section>
      </main>
    </section>
  );
}
