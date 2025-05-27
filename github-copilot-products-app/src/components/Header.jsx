export default function Header({ title }) {
  return (
    <header className="bg-blue-600 py-4 text-white text-center shadow">
      <h1 className="text-3xl font-bold">{title}</h1>
    </header>
  );
}
