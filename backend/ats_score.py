ACTION_VERBS = [
    "developed",
    "implemented",
    "designed",
    "optimized",
    "created",
    "managed",
    "led"
]

def calculate_ats_score(data):

    score = 0

    text = data["text"].lower()

    skills_count = len(data["skills"])

    # Skills
    if skills_count >= 8:
        score += 30

    elif skills_count >= 5:
        score += 20

    else:
        score += 10

    # Resume Length
    if len(text) > 1500:
        score += 20

    elif len(text) > 800:
        score += 15

    # Action Verbs
    action_count = 0

    for verb in ACTION_VERBS:
        action_count += text.count(verb)

    score += min(action_count * 2, 20)

    # Education
    if "education" in text:
        score += 10

    # Projects
    if "project" in text:
        score += 10

    # Experience
    if "experience" in text:
        score += 10

    return min(score, 100)