export default function Notification({ show, message }) {
  return (
    <div
      className={`fixed left-1/2 bottom-8 transform -translate-x-1/2 z-50 transition-transform duration-500 ${show ? 'translate-y-0' : 'translate-y-32'}`}
      style={{ minWidth: '260px' }}
      aria-live="polite"
    >
      <div className="bg-green-600 text-white px-6 py-3 rounded-full shadow-lg text-center text-lg font-semibold">
        {message}
      </div>
    </div>
  );
}
