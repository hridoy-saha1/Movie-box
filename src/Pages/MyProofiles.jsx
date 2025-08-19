import React, { useContext, useState } from 'react';
import { AuthContext } from '../Provider/AuthProvider';
import { toast } from 'react-toastify';
import { Helmet } from 'react-helmet-async';

const MyProfiles = () => {
  const { user, updateUser, setUser } = useContext(AuthContext);
  const [name, setName] = useState(user?.displayName || '');
  const [photo, setPhoto] = useState(user?.photoURL || '');
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const [isEditing, setIsEditing] = useState(false); // 👈 Toggle view/edit

  const handleProfileUpdate = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!name || !photo) {
      setError('Please fill in both fields.');
      return;
    }

    updateUser({ displayName: name, photoURL: photo })
      .then(() => {
        setUser({ ...user, displayName: name, photoURL: photo });
        toast.success("Profile updated successfully!")
        setSuccess('✅ Profile updated successfully!');
        setName('');
        setPhoto('');
        setIsEditing(false); 
      })
      .catch((err) => {
        setError(err.message);
      });
  };

  return (
   
    <>
    
    <Helmet><title>MyProfile</title></Helmet>
    
    <div className="max-w-4xl flex  gap-5 justify-center mx-auto px-6 py-12">
    
      <div className="  h-[350px] w-[300px] bg-fuchsia-950 text-white rounded-xl p-8 shadow-lg flex flex-col justify-center items-center">
        <img
          src={user?.photoURL}
          alt="User"
          className="w-28 h-28 rounded-full border-4 border-white shadow-md mb-4"
        />
        <h2 className="text-2xl font-bold">{user?.displayName || "Anonymous"}</h2>
        <p className="text-sm opacity-90">{user?.email}</p>

        <button
          onClick={() => setIsEditing(true)}
          className="mt-6 bg-white text-indigo-600 px-4 py-2 rounded hover:bg-gray-100 transition"
        >
          ✏️ Update Profile
        </button>
      </div>

     
      {isEditing && (
        <div className="bg-white mt-6 rounded-xl  h-[350px] w-[300px]  shadow-lg p-8">
          <h3 className="text-xl font-semibold text-indigo-600 mb-6 text-center">
            Edit Your Profile
          </h3>
          <form onSubmit={handleProfileUpdate} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter new name"
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Photo URL
              </label>
              <input
                type="text"
                value={photo}
                onChange={(e) => setPhoto(e.target.value)}
                placeholder="Enter new photo URL"
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            {success && <p className="text-green-600 text-sm">{success}</p>}
            {error && <p className="text-red-600 text-sm">{error}</p>}

            <div className="flex justify-between items-center gap-4">
              <button
                type="submit"
                className="bg-indigo-600 text-white w-full py-2 rounded hover:bg-indigo-700"
              >
                Save Changes
              </button>
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="bg-gray-200 text-gray-800 w-full py-2 rounded hover:bg-gray-300"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
    </>

    
  );
};

export default MyProfiles;
