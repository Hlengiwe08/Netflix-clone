import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Pencil, Check, X } from 'lucide-react';
import { useProfile, AVATAR_COLORS } from '../context/ProfileContext';
import type { Profile } from '../types';

const ProfileSelect = () => {
  const { profiles, loading, selectProfile, addProfile, removeProfile } = useProfile();
  const navigate = useNavigate();
  const [manageMode, setManageMode] = useState(false);
  const [adding, setAdding] = useState(false);
  const [newName, setNewName] = useState('');
  const [newColor, setNewColor] = useState(AVATAR_COLORS[0]);
  const [saving, setSaving] = useState(false);

  const handleSelect = (profile: Profile) => {
    if (manageMode) return;
    selectProfile(profile);
    navigate('/browse');
  };

  const handleAdd = async () => {
    if (!newName.trim()) return;
    setSaving(true);
    try {
      await addProfile(newName.trim(), newColor);
      setNewName('');
      setAdding(false);
    } catch (err) {
      console.error('Failed to add profile:', err);
    } finally {
      setSaving(false);
    }
  };

  const handleRemove = async (profileId: string) => {
    try {
      await removeProfile(profileId);
    } catch (err) {
      console.error('Failed to remove profile:', err);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <p className="text-white">Loading profiles...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center px-4">
      <h1 className="text-white text-3xl md:text-5xl font-semibold mb-10">
        {manageMode ? 'Manage Profiles' : "Who's watching?"}
      </h1>

      <div className="flex flex-wrap gap-6 justify-center max-w-3xl mb-10">
        {profiles.map((profile) => (
          <div key={profile._id} className="flex flex-col items-center gap-2">
            <button
              onClick={() => handleSelect(profile)}
              className="relative w-24 h-24 md:w-32 md:h-32 rounded-md flex items-center justify-center text-white text-3xl md:text-4xl font-bold transition hover:ring-4 hover:ring-white overflow-hidden"
              style={{
                background: profile.isKids
                  ? 'linear-gradient(135deg, #ff6b6b, #f5a623, #4dd0e1, #7c4dff)'
                  : profile.color,
              }}
            >
              {profile.isKids ? (
                <span className="text-white text-lg md:text-xl font-extrabold italic drop-shadow">
                  KIDS
                </span>
              ) : (
                profile.name.charAt(0).toUpperCase()
              )}
              {manageMode && (
                <span className="absolute inset-0 bg-black/50 flex items-center justify-center rounded-md">
                  <Pencil size={28} className="text-white" />
                </span>
              )}
            </button>
            <span className="text-neutral-400 text-sm md:text-base">{profile.name}</span>
            {manageMode && !profile.isKids && profiles.length > 1 && (
              <button
                onClick={() => handleRemove(profile._id)}
                className="text-neutral-500 hover:text-red-500 text-xs flex items-center gap-1 transition"
              >
                <X size={14} /> Remove
              </button>
            )}
          </div>
        ))}

        {profiles.length < 5 && !adding && (
          <button
            onClick={() => setAdding(true)}
            className="flex flex-col items-center gap-2 group"
          >
            <div className="w-24 h-24 md:w-32 md:h-32 rounded-md border-2 border-dashed border-neutral-600 flex items-center justify-center group-hover:border-white transition">
              <Plus size={40} className="text-neutral-500 group-hover:text-white transition" />
            </div>
            <span className="text-neutral-400 text-sm md:text-base">Add Profile</span>
          </button>
        )}
      </div>

      {adding && (
        <div className="bg-neutral-900 rounded-md p-6 w-full max-w-sm mb-10">
          <input
            type="text"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="Profile name"
            autoFocus
            className="w-full bg-neutral-800 text-white rounded px-4 py-3 outline-none mb-4 focus:ring-2 focus:ring-red-600"
          />
          <div className="flex gap-2 mb-4">
            {AVATAR_COLORS.map((color) => (
              <button
                key={color}
                onClick={() => setNewColor(color)}
                className={`w-8 h-8 rounded-full transition ${
                  newColor === color ? 'ring-2 ring-white ring-offset-2 ring-offset-neutral-900' : ''
                }`}
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
          <div className="flex gap-3">
            <button
              onClick={handleAdd}
              disabled={saving}
              className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 rounded font-semibold transition disabled:opacity-50"
            >
              {saving ? 'Adding...' : 'Add'}
            </button>
            <button
              onClick={() => setAdding(false)}
              className="flex-1 bg-neutral-700 hover:bg-neutral-600 text-white py-2 rounded font-semibold transition"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      <button
        onClick={() => setManageMode((prev) => !prev)}
        className="border border-neutral-500 text-neutral-400 hover:text-white hover:border-white px-6 py-2 rounded flex items-center gap-2 transition"
      >
        {manageMode ? (
          <>
            <Check size={18} /> Done
          </>
        ) : (
          'Manage Profiles'
        )}
      </button>
    </div>
  );
};

export default ProfileSelect;