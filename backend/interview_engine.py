QUESTIONS = {

    "python": [

        {
            "title": "Top Python Interview Questions",
            "questions": [
                "Explain OOP concepts in Python.",
                "Difference between list and tuple.",
                "What are decorators?",
                "Explain generators in Python.",
                "Difference between deep copy and shallow copy."
            ],
            "resources": [
                {
                    "name": "GeeksforGeeks Python Interview",
                    "url": "https://www.geeksforgeeks.org/python-interview-questions/"
                },
                {
                    "name": "LeetCode Python",
                    "url": "https://leetcode.com/"
                }
            ]
        }
    ],

    "java": [

        {
            "title": "Top Java Interview Questions",
            "questions": [
                "What is JVM?",
                "Explain method overloading and overriding.",
                "What is multithreading?",
                "Difference between HashMap and HashSet.",
                "Explain OOP principles in Java."
            ],
            "resources": [
                {
                    "name": "GeeksforGeeks Java Interview",
                    "url": "https://www.geeksforgeeks.org/java-interview-questions/"
                },
                {
                    "name": "Java Roadmap",
                    "url": "https://roadmap.sh/java"
                }
            ]
        }
    ],

    "react": [

        {
            "title": "Top React Interview Questions",
            "questions": [
                "What are React Hooks?",
                "Difference between state and props.",
                "What is virtual DOM?",
                "Explain useEffect.",
                "What is JSX?"
            ],
            "resources": [
                {
                    "name": "React Official Docs",
                    "url": "https://react.dev/"
                },
                {
                    "name": "React Interview Questions",
                    "url": "https://www.interviewbit.com/react-interview-questions/"
                }
            ]
        }
    ],

    "sql": [

        {
            "title": "Top SQL Interview Questions",
            "questions": [
                "What is normalization?",
                "Difference between DELETE and TRUNCATE.",
                "What are joins?",
                "What is indexing?",
                "Explain primary and foreign keys."
            ],
            "resources": [
                {
                    "name": "W3Schools SQL",
                    "url": "https://www.w3schools.com/sql/"
                },
                {
                    "name": "SQL Interview Questions",
                    "url": "https://www.interviewbit.com/sql-interview-questions/"
                }
            ]
        }
    ]
}

def generate_questions(skills):

    output = []

    for skill in skills:

        key = skill.lower()

        if key in QUESTIONS:

            output.extend(QUESTIONS[key])

    return output