import "./CursorTracker.css";

function CursorTracker() {
  return (
    <div className="roaming-pet" aria-hidden="true">
      <div className="pet-character">

        <div className="pet-ear pet-ear-left" />
        <div className="pet-ear pet-ear-right" />

        <div className="pet-head">
          <div className="pet-eyes">
            <span />
            <span />
          </div>

          <div className="pet-mouth" />
        </div>

        <div className="pet-body-main">
          <div className="pet-screen">
            <span>&lt;/&gt;</span>
          </div>
        </div>

      </div>

      <div className="pet-shadow" />
    </div>
  );
}

export default CursorTracker;