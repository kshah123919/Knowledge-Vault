
import api from "../services/api";
import { useEffect, useState } from "react";
import {
  Camera,
  Edit,
  Lock,
  Trash2,
  UserRound,
  Mail,
  AtSign,
  Save,
  X,
  ShieldCheck,
} from "lucide-react";
import toast from "react-hot-toast";

interface User {
  _id: string;
  fullName: string;
  username: string;
  email: string;
  avatar?: string;
}

function Profile() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const [editMode, setEditMode] = useState(false);

  const [fullName, setFullName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");

  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [showPasswordForm, setShowPasswordForm] = useState(false);

  // ---------------- GET USER ----------------

  const getuser = async () => {
    try {
      const response = await api.get("/api/users/current-user");
      const userData = response.data.user;

      setUser(userData);
      setFullName(userData.fullName);
      setUsername(userData.username);
      setEmail(userData.email);
    } catch (error) {
      console.log(error);
      toast.error("Failed to load profile");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getuser();
  }, []);

  // ---------------- CHANGE AVATAR ----------------

  const handleAvatarChange = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];

    if (!file) return;

    try {
      const formData = new FormData();
      formData.append("avatar", file);

      await api.patch("/api/users/update-avatar", formData);

      toast.success("Profile photo updated");
      getuser();
    } catch (error) {
      console.log(error);
      toast.error("Failed to update profile photo");
    } finally {
      e.target.value = "";
    }
  };

  // ---------------- EDIT PROFILE ----------------

  const handleUpdateProfile = async () => {
    try {
      await api.patch("/api/users/update-account", {
        fullName,
        username,
        email,
      });

      toast.success("Profile updated successfully");
      setEditMode(false);
      getuser();
    } catch (error) {
      console.log(error);
      toast.error("Failed to update profile");
    }
  };

  // ---------------- CHANGE PASSWORD ----------------

  const handleChangePassword = async () => {
    if (!oldPassword || !newPassword) {
      toast.error("Please fill all password fields");
      return;
    }

    try {
      await api.patch("/api/users/change-password", {
        oldPassword,
        newPassword,
      });

      toast.success("Password changed successfully");

      setOldPassword("");
      setNewPassword("");
      setShowPasswordForm(false);
    } catch (error) {
      console.log(error);
      toast.error("Failed to change password");
    }
  };

  // ---------------- REMOVE AVATAR ----------------

  const handleRemoveAvatar = async () => {
    if (!user?.avatar) {
      toast.error("No profile photo to remove");
      return;
    }

    const confirmDelete = window.confirm(
      "Are you sure you want to remove your profile photo?"
    );

    if (!confirmDelete) return;

    try {
      await api.delete("/api/users/remove-avatar");

      toast.success("Profile photo removed");
      getuser();
    } catch (error) {
      console.log(error);
      toast.error("Failed to remove profile photo");
    }
  };

  const handleCancelEdit = () => {
    setFullName(user?.fullName || "");
    setUsername(user?.username || "");
    setEmail(user?.email || "");
    setEditMode(false);
  };

  const inputStyle =
    "w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm text-slate-700 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100";

  const labelStyle =
    "block text-sm font-semibold text-slate-700 mb-2";

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50/80 p-6">
        <div className="max-w-4xl mx-auto bg-white border border-slate-200 rounded-xl p-10 text-center">
          <p className="text-sm text-slate-500">
            Loading your profile...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50/80 p-4 sm:p-6">
      <div className="max-w-4xl mx-auto">

        {/* PAGE HEADER */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-slate-800">
            My Profile
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Manage your account and personal details.
          </p>
        </div>

        {/* PROFILE CARD */}
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">

          {/* PROFILE HEADER */}
          <div className="p-6 sm:p-8">

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">

              {/* AVATAR AND USER DETAILS */}
              <div className="flex items-center gap-5">

                <div className="relative shrink-0">
                  {user?.avatar ? (
                    <img
                      src={user.avatar}
                      alt="Profile"
                      className="w-24 h-24 rounded-full object-cover border-4 border-indigo-50"
                    />
                  ) : (
                    <div className="w-24 h-24 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center border-4 border-indigo-100">
                      <span className="text-3xl font-bold">
                        {user?.fullName?.charAt(0)?.toUpperCase() || "U"}
                      </span>
                    </div>
                  )}

                  {/* CAMERA BUTTON */}
                  <label className="absolute bottom-0 right-0 bg-indigo-600 text-white p-2 rounded-full cursor-pointer hover:bg-indigo-700 transition shadow-md">
                    <Camera size={16} />
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={handleAvatarChange}
                    />
                  </label>
                </div>

                <div className="min-w-0">
                  <h2 className="text-xl font-bold text-slate-800 break-words">
                    {user?.fullName}
                  </h2>

                  <p className="text-sm text-slate-500 mt-1">
                    @{user?.username}
                  </p>

                  <p className="text-sm text-slate-500 mt-1 break-all">
                    {user?.email}
                  </p>

                  <span className="inline-flex items-center gap-1.5 mt-3 text-xs font-medium text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-full">
                    <ShieldCheck size={14} />
                    Account Profile
                  </span>
                </div>

              </div>

              {/* EDIT BUTTON */}
              <button
                onClick={() => {
                  if (editMode) {
                    handleCancelEdit();
                  } else {
                    setEditMode(true);
                    setShowPasswordForm(false);
                  }
                }}
                className="flex items-center justify-center gap-2 px-4 py-2.5 border border-slate-200 rounded-lg text-sm font-semibold text-slate-600 hover:bg-slate-50 hover:text-indigo-600 transition cursor-pointer"
              >
                {editMode ? <X size={17} /> : <Edit size={17} />}
                {editMode ? "Cancel" : "Edit Profile"}
              </button>

            </div>
          </div>

          <div className="border-t border-slate-100" />

          {/* EDIT PROFILE */}
          {editMode && (
            <div className="p-6 sm:p-8">

              <div className="mb-5">
                <h3 className="font-bold text-lg text-slate-800">
                  Edit Personal Information
                </h3>
                <p className="text-sm text-slate-500 mt-1">
                  Update your profile information below.
                </p>
              </div>

              <div className="space-y-5">

                <div>
                  <label className={labelStyle}>
                    Full Name
                  </label>
                  <div className="relative">
                    <UserRound
                      size={17}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                    <input
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className={`${inputStyle} pl-10`}
                      placeholder="Enter your full name"
                    />
                  </div>
                </div>

                <div>
                  <label className={labelStyle}>
                    Username
                  </label>
                  <div className="relative">
                    <AtSign
                      size={17}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                    <input
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      className={`${inputStyle} pl-10`}
                      placeholder="Enter username"
                    />
                  </div>
                </div>

                <div>
                  <label className={labelStyle}>
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail
                      size={17}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className={`${inputStyle} pl-10`}
                      placeholder="Enter email address"
                    />
                  </div>
                </div>

                <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3 pt-2">
                  <button
                    onClick={handleCancelEdit}
                    className="px-5 py-2.5 border border-slate-200 rounded-lg text-sm font-semibold text-slate-600 hover:bg-slate-50 transition cursor-pointer"
                  >
                    Cancel
                  </button>

                  <button
                    onClick={handleUpdateProfile}
                    className="flex items-center justify-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-semibold transition cursor-pointer"
                  >
                    <Save size={17} />
                    Save Changes
                  </button>
                </div>

              </div>
            </div>
          )}

          {/* ACCOUNT SETTINGS */}
          {!editMode && (
            <div className="p-6 sm:p-8">

              <h3 className="font-bold text-lg text-slate-800 mb-1">
                Account Settings
              </h3>

              <p className="text-sm text-slate-500 mb-5">
                Manage your password and profile photo.
              </p>

              {/* CHANGE PASSWORD CARD */}
              <div className="border border-slate-200 rounded-xl p-4 sm:p-5">

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">

                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-indigo-50 text-indigo-600 rounded-lg">
                      <Lock size={20} />
                    </div>

                    <div>
                      <p className="font-semibold text-slate-800 text-sm">
                        Change Password
                      </p>
                      <p className="text-xs text-slate-500 mt-1">
                        Update your account password.
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => setShowPasswordForm(!showPasswordForm)}
                    className="px-4 py-2 border border-slate-200 rounded-lg text-sm font-semibold text-slate-600 hover:bg-slate-50 transition cursor-pointer"
                  >
                    {showPasswordForm ? "Cancel" : "Change"}
                  </button>

                </div>

                {/* PASSWORD FORM */}
                {showPasswordForm && (
                  <div className="mt-5 pt-5 border-t border-slate-100 space-y-4">

                    <div>
                      <label className={labelStyle}>
                        Current Password
                      </label>
                      <input
                        type="password"
                        placeholder="Enter current password"
                        value={oldPassword}
                        onChange={(e) => setOldPassword(e.target.value)}
                        className={inputStyle}
                      />
                    </div>

                    <div>
                      <label className={labelStyle}>
                        New Password
                      </label>
                      <input
                        type="password"
                        placeholder="Enter new password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        className={inputStyle}
                      />
                    </div>

                    <div className="flex justify-end">
                      <button
                        onClick={handleChangePassword}
                        className="flex items-center justify-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-semibold transition cursor-pointer"
                      >
                        <Lock size={16} />
                        Update Password
                      </button>
                    </div>

                  </div>
                )}
              </div>

              {/* REMOVE AVATAR */}
              {user?.avatar && (
                <div className="border border-rose-100 bg-rose-50/40 rounded-xl p-4 sm:p-5 mt-4">

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">

                    <div className="flex items-center gap-3">
                      <div className="p-2.5 bg-rose-100 text-rose-600 rounded-lg">
                        <Trash2 size={19} />
                      </div>

                      <div>
                        <p className="font-semibold text-slate-800 text-sm">
                          Remove Profile Photo
                        </p>
                        <p className="text-xs text-slate-500 mt-1">
                          Remove your current profile picture.
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={handleRemoveAvatar}
                      className="px-4 py-2 border border-rose-200 text-rose-600 hover:bg-rose-100 rounded-lg text-sm font-semibold transition cursor-pointer"
                    >
                      Remove Photo
                    </button>

                  </div>
                </div>
              )}

            </div>
          )}

        </div>
      </div>
    </div>
  );
}

export default Profile;
