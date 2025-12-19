function StatsCard({ title, value, icon, gradient, onClick, clickable }) {
  return (
    <div
      onClick={clickable ? onClick : undefined}
      className={`bg-gradient-to-br ${gradient} rounded-2xl p-6 shadow-xl transform transition-all duration-300 hover:scale-105 ${
        clickable ? 'cursor-pointer hover:shadow-2xl' : ''
      }`}
    >
      <div className="flex items-center justify-between mb-4">
        <div className="text-4xl">{icon}</div>
        {clickable && (
          <div className="text-white/80 text-sm">
            Click to view
          </div>
        )}
      </div>
      <h3 className="text-white/90 text-sm font-medium mb-1">{title}</h3>
      <p className="text-white text-3xl font-bold">{value.toLocaleString()}</p>
    </div>
  );
}

export default StatsCard;
