export default function Loading() {
  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center', 
      minHeight: '80vh',
      width: '100%',
      color: '#cdd8ff',
      fontFamily: 'system-ui, sans-serif'
    }}>
      <div style={{ fontSize: '4rem', marginBottom: '20px', animation: 'pulseIcon 1.5s ease-in-out infinite alternate' }}>🌤️</div>
      <h2 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '30px', letterSpacing: '1px' }}>Fetching Weather...</h2>
      <div style={{ width: '200px', height: '6px', background: 'rgba(255, 255, 255, 0.1)', borderRadius: '6px', overflow: 'hidden' }}>
        <div style={{ 
          width: '50%', 
          height: '100%', 
          background: 'linear-gradient(90deg, #5b8def, #ffb454)', 
          borderRadius: '6px',
          animation: 'slideProgress 1.2s ease-in-out infinite' 
        }}></div>
      </div>
      <style>{`
        @keyframes pulseIcon {
          0% { transform: scale(0.9); filter: drop-shadow(0 0 10px rgba(255, 255, 255, 0.2)); }
          100% { transform: scale(1.1); filter: drop-shadow(0 0 25px rgba(255, 255, 255, 0.6)); }
        }
        @keyframes slideProgress {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(200%); }
        }
      `}</style>
    </div>
  );
}
