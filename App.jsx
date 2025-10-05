import RandomVerse from "./components/RandomVerse";
import SpecificVerse from "./components/SpecificVerse";

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col items-center justify-center p-6">
      <h1 className="text-3xl font-bold text-indigo-700 mb-8">
        📖 Bible Verse Finder
      </h1>
      <div className="flex flex-col gap-8 w-full max-w-lg">
        <RandomVerse />
        <SpecificVerse />
      </div>
    </div>
  );
}