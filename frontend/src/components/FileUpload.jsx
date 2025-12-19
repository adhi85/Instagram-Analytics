import { useState } from 'react';

export default function FileUpload({ onAnalyze, isLoading }) {
  const [followersFile, setFollowersFile] = useState(null);
  const [followingFile, setFollowingFile] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (followersFile && followingFile) {
      onAnalyze(followersFile, followingFile);
    }
  };

  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl border border-white/20 p-8 mb-8">
      <h2 className="text-3xl font-bold mb-6 text-white">Upload Instagram Data</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-purple-200 mb-3">
            📋 Followers File (followers_1.json)
          </label>
          <input
            type="file"
            accept=".json"
            onChange={(e) => setFollowersFile(e.target.files[0])}
            className="block w-full text-sm text-white
              file:mr-4 file:py-3 file:px-6
              file:rounded-full file:border-0
              file:text-sm file:font-semibold
              file:bg-gradient-to-r file:from-pink-500 file:to-purple-500
              file:text-white
              hover:file:from-pink-600 hover:file:to-purple-600
              file:cursor-pointer file:transition-all
              cursor-pointer
              bg-white/5 rounded-lg p-3 border border-white/10"
            required
          />
          {followersFile && (
            <p className="mt-2 text-sm text-green-300">✓ {followersFile.name}</p>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium text-purple-200 mb-3">
            📋 Following File (following.json)
          </label>
          <input
            type="file"
            accept=".json"
            onChange={(e) => setFollowingFile(e.target.files[0])}
            className="block w-full text-sm text-white
              file:mr-4 file:py-3 file:px-6
              file:rounded-full file:border-0
              file:text-sm file:font-semibold
              file:bg-gradient-to-r file:from-purple-500 file:to-indigo-500
              file:text-white
              hover:file:from-purple-600 hover:file:to-indigo-600
              file:cursor-pointer file:transition-all
              cursor-pointer
              bg-white/5 rounded-lg p-3 border border-white/10"
            required
          />
          {followingFile && (
            <p className="mt-2 text-sm text-green-300">✓ {followingFile.name}</p>
          )}
        </div>
        <button
          type="submit"
          disabled={!followersFile || !followingFile || isLoading}
          className="w-full bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 
            text-white font-bold py-4 px-6 rounded-xl
            hover:from-pink-600 hover:via-purple-600 hover:to-indigo-600
            disabled:from-gray-600 disabled:to-gray-600 disabled:cursor-not-allowed
            transition-all transform hover:scale-[1.02] active:scale-[0.98]
            shadow-lg disabled:opacity-50"
        >
          {isLoading ? (
            <span className="flex items-center justify-center">
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Analyzing...
            </span>
          ) : (
            '🚀 Analyze Followers'
          )}
        </button>
      </form>
    </div>
  );
}
