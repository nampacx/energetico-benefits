import { useApp } from '../../context/AppContext';
import ProfileEditor from './ProfileEditor';

export default function ProfileModal({ onClose }) {
  const { currentUser, updateProfile } = useApp();

  function handleSave(updates) {
    updateProfile(updates);
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-lg p-6 overflow-y-auto max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-bold text-gray-900">My Profile</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-900 transition-colors text-xl leading-none"
            title="Close"
          >
            ✕
          </button>
        </div>

        <ProfileEditor user={currentUser} onSave={handleSave} onCancel={onClose} />

        <div className="mt-6 pt-4 border-t border-gray-100">
          <h3 className="text-sm font-semibold text-gray-700 mb-2">Account Details</h3>
          <dl className="text-sm space-y-1 text-gray-600">
            <div className="flex gap-2">
              <dt className="font-medium text-gray-500 w-28">Email</dt>
              <dd>{currentUser.email}</dd>
            </div>
            <div className="flex gap-2">
              <dt className="font-medium text-gray-500 w-28">Member since</dt>
              <dd>{currentUser.createdAt}</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}
