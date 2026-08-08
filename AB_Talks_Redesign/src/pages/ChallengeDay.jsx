import { useEffect, useState } from "react";
import "./ChallengeDay.css";

const initialRequirements = [
  {
    id: 1,
    title: "Create a GET endpoint",
    completed: false,
  },
  {
    id: 2,
    title: "Create a POST endpoint",
    completed: false,
  },
  {
    id: 3,
    title: "Validate incoming data",
    completed: false,
  },
  {
    id: 4,
    title: "Handle invalid requests",
    completed: false,
  },
  {
    id: 5,
    title: "Test your API",
    completed: false,
  },
];

function ChallengeDay() {
  const [requirements, setRequirements] = useState(initialRequirements);

  const [githubUrl, setGithubUrl] = useState("");
  const [linkedinUrl, setLinkedinUrl] = useState("");

  const [showCelebration, setShowCelebration] = useState(false);
  const [hasCelebrated, setHasCelebrated] = useState(false);

  const [formError, setFormError] = useState("");

  const [isSubmitted, setIsSubmitted] = useState(false);

  /* =====================================================
     REQUIREMENT PROGRESS
     ===================================================== */

  const completedCount = requirements.filter(
    (requirement) => requirement.completed
  ).length;

  const totalRequirements = requirements.length;

  const requirementProgress =
    totalRequirements === 0
      ? 0
      : Math.round((completedCount / totalRequirements) * 100);

  /* =====================================================
     100% COMPLETION DETECTION
     ===================================================== */

  useEffect(() => {
    if (requirementProgress === 100 && !hasCelebrated) {
      setShowCelebration(true);
      setHasCelebrated(true);

      const timer = setTimeout(() => {
        setShowCelebration(false);
      }, 6500);

      return () => clearTimeout(timer);
    }

    if (requirementProgress < 100) {
      setHasCelebrated(false);
    }
  }, [requirementProgress, hasCelebrated]);

  /* =====================================================
     TOGGLE REQUIREMENT
     ===================================================== */

  const toggleRequirement = (id) => {
    setRequirements((currentRequirements) =>
      currentRequirements.map((requirement) =>
        requirement.id === id
          ? {
              ...requirement,
              completed: !requirement.completed,
            }
          : requirement
      )
    );
  };

  /* =====================================================
     SUBMIT PROOF
     ===================================================== */

  const handleSubmit = (event) => {
    event.preventDefault();

    setFormError("");

    if (requirementProgress < 100) {
      setFormError(
        "Complete all requirements before submitting your proof of work."
      );
      return;
    }

    if (!githubUrl.trim()) {
      setFormError("Please add your GitHub repository or commit URL.");
      return;
    }

    if (!linkedinUrl.trim()) {
      setFormError("Please add your LinkedIn post URL.");
      return;
    }

    setIsSubmitted(true);
  };

  /* =====================================================
     COMPLETED SCREEN
     ===================================================== */

  if (isSubmitted) {
    return (
      <div className="completed-page">
        <div className="completed-content">

          <div className="completed-icon">
            ✓
          </div>

          <span className="completed-label">
            DAY 12 COMPLETE
          </span>

          <h1>
            You shipped it.
          </h1>

          <p>
            Your Day 12 proof of work has been submitted.
            Keep the streak alive and come back tomorrow.
          </p>

          <div className="completed-stats">

            <div>
              <strong>12</strong>
              <span>DAY</span>
            </div>

            <div>
              <strong>60</strong>
              <span>TOTAL DAYS</span>
            </div>

            <div>
              <strong>20%</strong>
              <span>CHALLENGE</span>
            </div>

          </div>

          <a href="/dashboard">
            Back to Dashboard →
          </a>

        </div>
      </div>
    );
  }

  /* =====================================================
     MAIN PAGE
     ===================================================== */

  return (
    <div className="day-page">

      {/* =================================================
          HEADER
          ================================================= */}

      <header className="app-header">

        <a
          href="/"
          className="app-brand"
        >
          AB<span>TALKS</span>
        </a>

        <div className="header-right">

          <div className="challenge-counter">

            <strong>
              DAY 12
            </strong>

            <div className="header-progress">
              <div
                style={{
                  width: "20%",
                }}
              />
            </div>

            <span>
              60
            </span>

          </div>

          <button
            className="header-icon"
            type="button"
            aria-label="Help"
          >
            ?
          </button>

          <button
            className="header-avatar"
            type="button"
            aria-label="Profile"
          >
            A
          </button>

        </div>

      </header>


      {/* =================================================
          MAIN LAYOUT
          ================================================= */}

      <div className="day-layout">

        {/* =================================================
            SIDEBAR
            ================================================= */}

        <aside className="day-sidebar">

          <p className="sidebar-label">
            CHALLENGE
          </p>

          <a
            href="#today"
            className="sidebar-link active"
          >
            <span>01</span>
            Today's Task
          </a>

          <a
            href="#requirements"
            className="sidebar-link"
          >
            <span>02</span>
            Requirements
          </a>

          <a
            href="#proof"
            className="sidebar-link"
          >
            <span>03</span>
            Proof of Work
          </a>


          <div className="sidebar-bottom">

            <span>
              YOUR PROGRESS
            </span>

            <strong>
              12 / 60
            </strong>

            <div className="sidebar-progress">
              <div
                style={{
                  width: "20%",
                }}
              />
            </div>

            <small>
              20% completed
            </small>

          </div>

        </aside>


        {/* =================================================
            MAIN CONTENT
            ================================================= */}

        <main className="day-main">

          {/* Breadcrumb */}

          <div className="breadcrumb">
            <span>
              60-DAY CHALLENGE
            </span>

            <b>
              /
            </b>

            <span>
              DAY 12
            </span>
          </div>


          {/* =================================================
              HERO
              ================================================= */}

          <section className="day-hero">

            <div className="hero-copy">

              <div className="day-badge">
                DAY 12
                <span>OF 60</span>
              </div>

              <h1>
                Build a REST API
              </h1>

              <p>
                Build a simple REST API that allows users to
                create and retrieve tasks. Focus on clean
                endpoints, input validation, and proper
                error handling.
              </p>


              <div className="task-meta">

                <span>
                  Intermediate
                </span>

                <span>
                  45 min
                </span>

                <span>
                  API
                </span>

              </div>

            </div>


            {/* Hero progress */}

            <div className="hero-progress-box">

              <div className="hero-progress-top">

                <span>
                  CHALLENGE PROGRESS
                </span>

                <strong>
                  20%
                </strong>

              </div>

              <div className="hero-progress">

                <div
                  style={{
                    width: "20%",
                  }}
                />

              </div>

              <p>
                Day 12 of 60
              </p>

            </div>

          </section>


          {/* =================================================
              TODAY'S TASK
              ================================================= */}

          <section
            className="work-section"
            id="today"
          >

            <div className="section-top">

              <div>

                <span className="section-number">
                  01
                </span>

                <h2>
                  Today's Task
                </h2>

              </div>

              <span className="section-status">
                IN PROGRESS
              </span>

            </div>


            <div className="task-description">

              <p>
                Your goal is to create a working REST API
                that can handle task creation and retrieval.
              </p>

              <p>
                Keep your API predictable, validate incoming
                data, and return useful errors for invalid
                requests.
              </p>

            </div>


            <div className="task-callout">

              <div className="callout-icon">
                &gt;_
              </div>

              <div>

                <strong>
                  Build first. Document later.
                </strong>

                <span>
                  Focus on getting your endpoints working
                  before polishing the code.
                </span>

              </div>

            </div>

          </section>


          {/* =================================================
              REQUIREMENTS
              ================================================= */}

          <section
            className="work-section requirements-section"
            id="requirements"
          >

            <div className="section-top">

              <div>

                <span className="section-number">
                  02
                </span>

                <h2>
                  Requirements
                </h2>

              </div>

              <span className="requirement-count">
                {completedCount}/{totalRequirements}
              </span>

            </div>


            {/* Progress */}

            <div className="task-progress-area">

              <div className="task-progress-label">

                <span>
                  TASK PROGRESS
                </span>

                <strong>
                  {requirementProgress}%
                </strong>

              </div>


              <div className="task-progress">

                <div
                  style={{
                    width: `${requirementProgress}%`,
                  }}
                />

              </div>

            </div>


            {/* Requirement list */}

            <div className="requirements">

              {requirements.map((requirement, index) => (

                <button
                  key={requirement.id}
                  type="button"
                  className={`requirement-row ${
                    requirement.completed
                      ? "done"
                      : ""
                  }`}
                  onClick={() =>
                    toggleRequirement(requirement.id)
                  }
                >

                  <span className="req-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="req-name">
                    {requirement.title}
                  </span>

                  <span className="req-check">

                    {requirement.completed
                      ? "✓"
                      : ""}

                  </span>

                </button>

              ))}

            </div>


            {/* =================================================
                CELEBRATION
                ================================================= */}

            {showCelebration && (

              <div className="completion-celebration">

                {/* Confetti */}

                <div className="celebration-confetti">

                  {Array.from(
                    { length: 22 },
                    (_, index) => (
                      <span
                        key={index}
                        style={{
                          "--i": index,
                        }}
                      />
                    )
                  )}

                </div>


                {/* Icon */}

                <div className="celebration-icon">
                  ✓
                </div>


                {/* Message */}

                <div className="celebration-text">

                  <strong>
                    Challenge complete!
                  </strong>

                  <span>
                    You've finished all the requirements
                    for Day 12. Nice work.
                  </span>

                </div>

              </div>

            )}

          </section>


          {/* =================================================
              PROOF OF WORK
              ================================================= */}

          <section
            className="work-section"
            id="proof"
          >

            <div className="section-top">

              <div>

                <span className="section-number">
                  03
                </span>

                <h2>
                  Proof of Work
                </h2>

              </div>

              <span className="proof-required">
                REQUIRED
              </span>

            </div>


            <p className="proof-intro">
              Show your work. Add the GitHub repository or
              commit and your LinkedIn post for today's challenge.
            </p>


            <form onSubmit={handleSubmit}>

              <div className="proof-fields">

                {/* GitHub */}

                <div className="proof-input">

                  <label htmlFor="github">

                    <span className="input-logo">
                      GH
                    </span>

                    GitHub
                  </label>

                  <input
                    id="github"
                    type="url"
                    value={githubUrl}
                    onChange={(event) =>
                      setGithubUrl(event.target.value)
                    }
                    placeholder="https://github.com/..."
                  />

                </div>


                {/* LinkedIn */}

                <div className="proof-input">

                  <label htmlFor="linkedin">

                    <span className="input-logo">
                      in
                    </span>

                    LinkedIn
                  </label>

                  <input
                    id="linkedin"
                    type="url"
                    value={linkedinUrl}
                    onChange={(event) =>
                      setLinkedinUrl(event.target.value)
                    }
                    placeholder="https://linkedin.com/..."
                  />

                </div>

              </div>


              {/* Error */}

              {formError && (

                <div className="form-error">
                  {formError}
                </div>

              )}


              {/* Submit */}

              <button
                type="submit"
                className="complete-button"
              >

                <span>
                  Complete Day 12
                </span>

                <b>
                  →
                </b>

              </button>


              <p className="proof-note">
                Both links are required to complete the day.
              </p>

            </form>

          </section>

        </main>

      </div>

    </div>
  );
}

export default ChallengeDay;