import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaStickyNote, FaArrowLeft, FaTrash, FaRegCopy } from "react-icons/fa";

const NoteBook = () => {
  const navigate = useNavigate();
  const [note, setNote] = useState("");

  const wordCount = note.trim() ? note.trim().split(/\s+/).length : 0;

  return (
    <section className="min-h-screen bg-[#0b1120] text-white px-6 py-10">
      <div className="max-w-5xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 mb-10 px-5 py-3 rounded-xl bg-white/10 hover:bg-cyan-500 transition"
        >
          <FaArrowLeft />
          Back
        </button>

        {/* Heading */}
        <div className="flex items-center gap-3 mb-4">
          <FaStickyNote className="text-4xl text-cyan-400" />
          <h1 className="text-5xl font-bold">
            Quick <span className="text-cyan-400">Notepad</span>
          </h1>
        </div>

        <p className="text-gray-400 mb-8">
          Write down AI suggestions, debugging notes, project ideas, or anything
          you don't want to forget.
        </p>

        {/* Warning */}
        <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-4 mb-6">
          <p className="text-yellow-300 text-sm">
            ⚠️ Notes are temporary and will be permanently deleted after
            refreshing or closing the page.
          </p>
        </div>

        {/* Notepad */}
        <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
          {/* Toolbar */}
          <div className="flex justify-between items-center border-b border-white/10 px-6 py-4">
            <div className="flex gap-6 text-gray-400 text-sm">
              <span>Words: {wordCount}</span>
              <span>Characters: {note.length}</span>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => navigator.clipboard.writeText(note)}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-600 transition"
              >
                <FaRegCopy />
                Copy
              </button>

              <button
                onClick={() => setNote("")}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-red-500 hover:bg-red-600 transition"
              >
                <FaTrash />
                Clear
              </button>
            </div>
          </div>

          {/* Text Area */}
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Start writing your notes here..."
            className="w-full h-[500px] bg-transparent resize-none outline-none p-6 text-lg leading-8 placeholder:text-gray-500"
          />
        </div>
      </div>
    </section>
  );
};

export default NoteBook;
