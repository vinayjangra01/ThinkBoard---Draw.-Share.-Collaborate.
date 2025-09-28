import CreateRoomForm from './CreateRoomForm';
import JoinRoomForm from './JoinRoomForm';
import styles from './index.module.css';

export default function Forms() {
  return (
    <div className="container py-5">
      <div className="row justify-content-center g-4">
        {/* Create Room Card */}
        <div
          className={`col-md-5 p-4 border border-2 border-primary rounded-3 shadow-sm bg-white d-flex flex-column align-items-center ${styles['form-box']}`}
        >
          <h2 className="text-primary fw-bold mb-4">Create Room</h2>
          <CreateRoomForm />
        </div>

        {/* Join Room Card */}
        <div
          className={`col-md-5 p-4 border border-2 border-primary rounded-3 shadow-sm bg-white d-flex flex-column align-items-center ${styles['form-box']}`}
        >
          <h2 className="text-primary fw-bold mb-4">Join Room</h2>
          <JoinRoomForm />
        </div>
      </div>
    </div>
  );
}
