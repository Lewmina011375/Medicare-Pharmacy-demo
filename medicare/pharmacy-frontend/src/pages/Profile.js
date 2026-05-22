import { useNavigate } from 'react-router-dom';
import { isLoggedIn, logout } from '../services/userService';

function Profile() {
  const navigate = useNavigate();
  const fullName = localStorage.getItem('fullName');
  const email = localStorage.getItem('email');
  const role = localStorage.getItem('role');

  function handleLogout() {
    logout();
    navigate('/');
  }

  if (!isLoggedIn()) {
    navigate('/login');
    return null;
  }

  return (
    <section className="mx-auto max-w-2xl px-4 py-10 md:px-6">
      <h1 className="mb-6 text-2xl font-bold text-[#191e2b]">Profile</h1>
      <div className="space-y-4 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <div>
          <label className="text-xs text-gray-500">Name</label>
          <p className="text-sm font-medium text-gray-900">{fullName || '—'}</p>
        </div>
        <div>
          <label className="text-xs text-gray-500">Email</label>
          <p className="text-sm font-medium text-gray-900">{email || '—'}</p>
        </div>
        <div>
          <label className="text-xs text-gray-500">Role</label>
          <p className="text-sm font-medium text-gray-900">{role || 'USER'}</p>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="btn-primary mt-4 px-4 py-2"
        >
          Log out
        </button>
      </div>
    </section>
  );
}

export default Profile;
