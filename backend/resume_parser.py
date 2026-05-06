import fitz
import docx
import re

def extract_text_from_pdf(file):

    text = ""

    pdf = fitz.open(stream=file.read(), filetype="pdf")

    for page in pdf:
        text += page.get_text()

    return text

def extract_text_from_docx(file):

    doc = docx.Document(file)

    return "\n".join([para.text for para in doc.paragraphs])

def extract_resume_data(file):

    filename = file.filename

    if filename.endswith('.pdf'):
        text = extract_text_from_pdf(file)

    elif filename.endswith('.docx'):
        text = extract_text_from_docx(file)

    else:
        return {}

    skills = []

    skill_keywords = [
        "python",
        "java",
        "javascript",
        "react",
        "flask",
        "sql",
        "aws",
        "html",
        "css",
        "mysql"
    ]

    for skill in skill_keywords:
        if skill.lower() in text.lower():
            skills.append(skill)

    email = re.findall(r'\S+@\S+', text)

    return {
        "text": text,
        "skills": skills,
        "email": email[0] if email else "Not Found"
    }