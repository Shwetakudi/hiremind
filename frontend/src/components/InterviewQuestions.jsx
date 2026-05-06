import { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

function InterviewQuestions({ questions }) {

  const [openIndex, setOpenIndex] = useState(null);

  const toggleQuestion = (index) => {

    if (openIndex === index) {
      setOpenIndex(null);
    } else {
      setOpenIndex(index);
    }
  };

  return (

    <div className="bg-white shadow-lg rounded-xl p-6">

      <h2 className="text-3xl font-bold mb-6">
        Interview Preparation Hub
      </h2>

      <div className="space-y-5">

        {questions.map((item, index) => (

          <div
            key={index}
            className="border rounded-xl overflow-hidden"
          >

            <button
              onClick={() => toggleQuestion(index)}
              className="w-full flex justify-between items-center p-5 bg-gray-100 hover:bg-gray-200"
            >

              <span className="font-bold">
                {item.title}
              </span>

              {
                openIndex === index
                ? <FaChevronUp />
                : <FaChevronDown />
              }

            </button>

            {
              openIndex === index && (

                <div className="p-5 bg-white">

                  <h3 className="font-semibold mb-3">
                    Common Interview Questions
                  </h3>

                  <ul className="list-disc pl-6 mb-5 space-y-2">

                    {item.questions.map((q, i) => (
                      <li key={i}>{q}</li>
                    ))}

                  </ul>

                  <h3 className="font-semibold mb-3">
                    Preparation Resources
                  </h3>

                  <div className="flex flex-col gap-2">

                    {item.resources.map((resource, i) => (

                      <a
                        key={i}
                        href={resource.url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-blue-600 underline"
                      >
                        {resource.name}
                      </a>

                    ))}

                  </div>

                </div>
              )
            }

          </div>

        ))}

      </div>

    </div>
  );
}

export default InterviewQuestions;