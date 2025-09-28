export default function CreateRoomForm() {
  return (
    <form className="p-4 rounded shadow-sm bg-white" style={{ maxWidth: "420px", margin: "auto" }}>
      {/* Name Input */}
      <div className="mb-3">
        <label className="form-label fw-semibold">Your Name</label>
        <input
          type="text"
          placeholder="Enter your name"
          className="form-control"
        />
      </div>

      {/* Room Code Section */}
      <div className="mb-3">
        <label className="form-label fw-semibold">Room Code</label>
        <div className="input-group">
          <input
            type="text"
            className="form-control"
            readOnly
            style={{ boxShadow: "none" }}
            placeholder="Click Generate to create"
          />
          <button className="btn btn-outline-primary" type="button">
            Generate
          </button>
          <button className="btn btn-outline-secondary" type="button">
            Copy
          </button>
        </div>
      </div>

      {/* Submit Button */}
      <div className="d-grid mt-4">
        <button type="submit" className="btn btn-dark btn-lg">
          Create Room
        </button>
      </div>
    </form>
  );
}
