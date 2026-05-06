import { CircularProgressbar } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

function ATSCard({ score }) {

  return (

    <div className="bg-white shadow-lg rounded-xl p-6">

      <h2 className="text-2xl font-bold mb-4">
        ATS Score
      </h2>

      <div className="w-40 h-40 mx-auto">

        <CircularProgressbar
          value={score}
          text={`${score}%`}
        />

      </div>

    </div>
  );
}

export default ATSCard;