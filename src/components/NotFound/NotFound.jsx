import "./NotFound.css";

function NotFound() {
  const goHome = () => {
    window.location.href = "/";
  };

  return (
    <main className="not-found">
      <div className="not-found-glow"></div>

      <div className="not-found-content">
        <p className="not-found-label">ERROR 404</p>

        <h1>
          Page <span>Not Found.</span>
        </h1>

        <p className="not-found-description">
          Sorry, the page you're looking for doesn't exist
          or may have been moved.
        </p>

        <button
          className="not-found-button"
          onClick={goHome}
        >
          Back to Home
          <span>→</span>
        </button>
      </div>
    </main>
  );
}

export default NotFound;