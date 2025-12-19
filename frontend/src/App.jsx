import { useState } from 'react';
import { analyzeFollowers } from './api';
import StatsCard from './components/StatsCard';
import UserList from './components/UserList';
import FileUpload from './components/FileUpload';

function App() {
  const [data, setData] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleAnalyze = async (followersFile, followingFile) => {
    setLoading(true);
    setError(null);
    setData(null);
    setActiveTab('overview');
    
    try {
      const result = await analyzeFollowers(followersFile, followingFile);
      setData(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const showUserList = (type) => {
    setActiveTab(type);
  };

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-white mb-2 tracking-tight">
            Find who doesn't follow you back
          </h1>
          <p className="text-purple-200 text-lg">
            And analyze your Instagram followers and following lists easily.
          </p>
        </div>

        <FileUpload onAnalyze={handleAnalyze} isLoading={loading} />

        {error && (
          <div className="bg-red-500/20 backdrop-blur-lg border border-red-500/50 text-white px-6 py-4 rounded-xl mb-6">
            <strong>Error:</strong> {error}
          </div>
        )}

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-white"></div>
          </div>
        ) : data ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <StatsCard
                title="Followers"
                value={data.followers_count}
                icon="👥"
                gradient="from-pink-500 to-rose-500"
              />
              <StatsCard
                title="Following"
                value={data.following_count}
                icon="➕"
                gradient="from-purple-500 to-indigo-500"
              />
              <StatsCard
                title="Not Following Back"
                value={data.not_following_back_count}
                icon="💔"
                gradient="from-orange-500 to-red-500"
                onClick={() => showUserList('not-following-back')}
                clickable
              />
              <StatsCard
                title="Mutual Followers"
                value={data.mutual_count}
                icon="🤝"
                gradient="from-green-500 to-emerald-500"
                onClick={() => showUserList('mutual')}
                clickable
              />
            </div>

            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 shadow-2xl border border-white/20">
              <div className="flex gap-4 mb-6 border-b border-white/20 pb-4">
                <button
                  onClick={() => setActiveTab('overview')}
                  className={`px-6 py-2 rounded-lg font-medium transition-all ${
                    activeTab === 'overview'
                      ? 'bg-white text-purple-600 shadow-lg'
                      : 'text-white hover:bg-white/20'
                  }`}
                >
                  Overview
                </button>
                <button
                  onClick={() => showUserList('not-following-back')}
                  className={`px-6 py-2 rounded-lg font-medium transition-all ${
                    activeTab === 'not-following-back'
                      ? 'bg-white text-purple-600 shadow-lg'
                      : 'text-white hover:bg-white/20'
                  }`}
                >
                  Not Following Back
                </button>
                <button
                  onClick={() => showUserList('not-followed-back')}
                  className={`px-6 py-2 rounded-lg font-medium transition-all ${
                    activeTab === 'not-followed-back'
                      ? 'bg-white text-purple-600 shadow-lg'
                      : 'text-white hover:bg-white/20'
                  }`}
                >
                  You Don't Follow
                </button>
                <button
                  onClick={() => showUserList('mutual')}
                  className={`px-6 py-2 rounded-lg font-medium transition-all ${
                    activeTab === 'mutual'
                      ? 'bg-white text-purple-600 shadow-lg'
                      : 'text-white hover:bg-white/20'
                  }`}
                >
                  Mutual
                </button>
              </div>

              {activeTab === 'overview' ? (
                <div className="text-white text-center py-12">
                  <h2 className="text-3xl font-bold mb-4">Welcome! 👋</h2>
                  <p className="text-purple-200 text-lg">
                    Select a category above to view detailed insights
                  </p>
                </div>
              ) : (
                <UserList
                  users={
                    activeTab === 'not-following-back'
                      ? data.not_following_back
                      : activeTab === 'not-followed-back'
                      ? data.not_followed_back
                      : data.mutual
                  }
                  count={
                    activeTab === 'not-following-back'
                      ? data.not_following_back_count
                      : activeTab === 'not-followed-back'
                      ? data.not_followed_back_count
                      : data.mutual_count
                  }
                  title={
                    activeTab === 'not-following-back'
                      ? "People who don't follow you back"
                      : activeTab === 'not-followed-back'
                      ? "People you don't follow back"
                      : 'Your mutual followers'
                  }
                />
              )}
            </div>
          </>
        ) : null}
      </div>
    </div>
  );
}

export default App;
