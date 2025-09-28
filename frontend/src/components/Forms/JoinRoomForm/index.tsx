export default function JoinRoomForm() {
  return (
    <form
      className="p-4 rounded shadow-sm bg-white"
      style={{ maxWidth: "420px", margin: "auto" }}
    >
      {/* Name Input */}
      <div className="mb-3">
        <label className="form-label fw-semibold">Your Name</label>
        <input
          type="text"
          className="form-control"
          placeholder="Enter your name"
        />
      </div>

      {/* Room Code (Disabled) */}
      <div className="mb-3">
        <label className="form-label fw-semibold">Room Code</label>
        <input
          type="text"
          className="form-control"
          disabled
          placeholder="Room code will appear here"
        />
      </div>

      {/* Submit Button */}
      <div className="d-grid mt-4">
        <button type="submit" className="btn btn-primary btn-lg">
          Join Room
        </button>
      </div>
    </form>
  );
}
