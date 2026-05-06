from flask import Flask, request, jsonify
from flask_cors import CORS

from resume_parser import extract_resume_data
from ats_score import calculate_ats_score
from interview_engine import generate_questions
from models import init_db

app = Flask(__name__)
CORS(app)

@app.route('/upload', methods=['POST'])
def upload_resume():

    file = request.files['resume']

    data = extract_resume_data(file)

    score = calculate_ats_score(data)

    questions = generate_questions(data["skills"])

    return jsonify({
        "parsed_data": data,
        "ats_score": score,
        "questions": questions
    })

if __name__ == '__main__':
    init_db()
    app.run(debug=True, port=5001)