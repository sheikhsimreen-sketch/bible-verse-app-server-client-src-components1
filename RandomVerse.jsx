import { useState } from "react";
import axios from "axios";

export default function RandomVerse() {
  const [verse, setVerse] = useState(null);

  const getRandomVerse = async () => {
    const res = await axios.get("http://localhost:4000/api/random");
    setVerse(res.data);
  };

  return (
    <div className="bg-white rounded-2xl shadow-md p-6 text-center">
      <h2 className="text-xl font-semibold text-indigo-600 mb-4">
        Random Verse
      </h2>
      <button
        onClick={getRandomVerse}
        className="bg-indigo-500 hover:bg-indigo-600 text-white px-4 py-2 rounded-lg"
      >
        Get Verse
      </button>
      {verse && (
        <p className="mt-4 text-gray-700 italic">
          “{verse.text}” — {verse.bookname} {verse.chapter}:{verse.verse}
        </p>
      )}
    </div>
  );
}