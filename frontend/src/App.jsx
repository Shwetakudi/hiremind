import { useState } from "react";
import axios from "axios";

import Navbar from "./components/Navbar";
import ATSCard from "./components/ATSCard";
import Skills from "./components/Skills";
import InterviewQuestions from "./components/InterviewQuestions";

function App() {

  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [darkMode, setDarkMode] = useState(false);

  const uploadResume = async () => {

    if (!file) {
      alert("Please select a resume");
      return;
    }

    const formData = new FormData();
  

    formData.append("resume", file);

    try {

      const response = await axios.post(
        "http://localhost:5001/upload",
        formData
      );

      setResult(response.data);

    } catch (error) {

      console.log(error);
      alert("Backend connection error");

    }
  };

  return (

    <div className={
  darkMode
    ? "min-h-screen bg-black text-white"
    : "min-h-screen bg-gray-100 text-black"
}>

      <Navbar
  darkMode={darkMode}
  setDarkMode={setDarkMode}
/>

      <div className="max-w-6xl mx-auto p-8">

        <div className="bg-white rounded-2xl shadow-lg p-10 mb-10">

          <h1 className="text-5xl font-bold mb-6">
            HireMind
          </h1>

          <p className="text-gray-600 mb-8">
            Upload your resume and get ATS score,
            skill analysis, and AI interview questions.
          </p>

          <div className="flex gap-4">

            <input
              type="file"
              onChange={(e) => setFile(e.target.files[0])}
              className="border p-3 rounded-lg w-full"
            />

            <button
              onClick={uploadResume}
              className="bg-black text-white px-8 py-3 rounded-lg hover:bg-gray-800"
            >
              Analyze Resume
            </button>

          </div>

        </div>

        {result && (

          <div className="grid md:grid-cols-2 gap-8">

            <ATSCard score={result.ats_score} />

            <Skills skills={result.parsed_data.skills} />

            <div className="md:col-span-2">

              <InterviewQuestions
                questions={result.questions}
              />

            </div>

          </div>

        )}

      </div>

    </div>
  );
}

export default App;