export default function Layout({ left, right }) {
  return (
    <div className="flex h-screen">
      <div className="w-1/5 p-2 border-r-2 border-blue-500">{left}</div>
      <div className="w-4/5">{right}</div>
    </div>
  );
}
