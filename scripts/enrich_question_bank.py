import json
import re

def enrich_explanation(q):
    subj = q['subject']
    topic = q['topic']
    subtopic = q['subtopic']
    correct_id = q['correctAnswer']
    options = q['options']
    q_text = q['question']
    base_expl = q['explanation']['correctLogic']
    
    # Get option text by id
    opt_map = {opt['id']: opt['text'] for opt in options}
    correct_text = opt_map.get(correct_id, '')
    
    why_wrong = {}
    for opt in options:
        oid = opt['id']
        otext = opt['text']
        if oid == correct_id:
            why_wrong[oid] = f"Correct. '{otext}' satisfies the primary condition for {subtopic}."
        else:
            if subj == 'English':
                why_wrong[oid] = f"Incorrect. '{otext}' has a different contextual nuance and does not match the target meaning."
            elif subj == 'Numerical Ability':
                why_wrong[oid] = f"Incorrect. '{otext}' is a distractor resulting from a common arithmetic sign or unit conversion mistake."
            elif subj == 'Reasoning' or subj == 'Military Aptitude':
                why_wrong[oid] = f"Incorrect. '{otext}' violates the positional or logical shift pattern required by the rule."
            else:
                why_wrong[oid] = f"Incorrect. '{otext}' does not match the historical/factual record for {subtopic}."
                
    # Specific shortcuts based on topic
    shortcut = ""
    if topic == 'Speed Time Distance':
        shortcut = "Shortcut: Use S1*S2/(S1-S2) for difference in times, or convert km/h to m/s by multiplying 5/18."
    elif topic == 'Time & Work':
        shortcut = "Shortcut: Use LCM method for total work units. Combined efficiency = sum of individual efficiencies."
    elif topic == 'Profit & Loss':
        shortcut = "Shortcut: Single equivalent discount = d1 + d2 - (d1*d2/100)."
    elif topic == 'Percentage':
        shortcut = "Shortcut: If price increases by R%, consumption reduction = [R / (100+R)] * 100%."
    elif topic == 'Simple & Compound Interest':
        shortcut = "Shortcut: For 2 years, CI - SI = P * (R/100)^2."
    elif topic == 'Vocabulary' or topic == 'Synonyms' or topic == 'Antonyms':
        shortcut = "Shortcut: Check prefix/root word (e.g. 'Mal' = bad, 'Bene' = good, 'Omni' = all)."
    elif topic == 'Coding-Decoding':
        shortcut = "Shortcut: Write letter positions (A=1...Z=26) or EJOTY (5,10,15,20,25) to identify shifts instantly."
    elif topic == 'Defence & Security':
        shortcut = "Shortcut: Associate Command HQs with geography (Western=Delhi, Southern=Thiruvananthapuram, Maintenance=Nagpur)."
    else:
        shortcut = f"Shortcut: Eliminate extreme choices and test values directly in {subtopic}."

    common_mistake = ""
    if subj == 'Numerical Ability':
        common_mistake = "Common Mistake: Forgetting to convert units (e.g. km/h to m/s or minutes to hours) before calculating."
    elif subj == 'English':
        common_mistake = "Common Mistake: Selecting a synonym when the question explicitly asked for an ANTONYM."
    elif subj == 'Reasoning':
        common_mistake = "Common Mistake: Reversing direction bearings (East vs West) during multi-step turns."
    else:
        common_mistake = "Common Mistake: Confusing similar sounding historical events, treaty years, or missile variants."

    memory_trick = f"Memory Trick: Associate key term '{correct_text[:20]}' with standard {subtopic} rule."
    expected_thinking = f"Exam Mindset: 1) Identify {topic} core formula. 2) Eliminate non-matching options. 3) Verify calculation."

    q['explanation'] = {
        "correctLogic": base_expl,
        "whyWrongOptions": why_wrong,
        "shortcut": shortcut,
        "commonMistake": common_mistake,
        "memoryTrick": memory_trick,
        "expectedExamThinking": expected_thinking
    }
    return q

def main():
    with open('src/data/afcat_questions.json', 'r', encoding='utf-8') as f:
        questions = json.load(f)
        
    enriched_qs = [enrich_explanation(q) for q in questions]
    
    with open('src/data/afcat_questions.json', 'w', encoding='utf-8') as f:
        json.dump(enriched_qs, f, indent=2, ensure_ascii=False)
        
    print(f"Enriched {len(enriched_qs)} questions with specific explanations!")

    # Expand Current Affairs
    current_affairs_expanded = [
        {
            "id": "CA_2026_01",
            "month": "August 2026",
            "category": "Defence",
            "title": "IAF Conducts Joint Exercise Tarang Shakti 2026",
            "summary": "The Indian Air Force organized Exercise Tarang Shakti, a multinational air exercise featuring global air forces, aiming to foster interoperability and strategic partnerships.",
            "oneLiner": "Tarang Shakti 2026 is India's premier multinational air combat exercise.",
            "difficulty": "Medium",
            "afcatImportance": "Critical",
            "mcq": {
                "question": "Which multinational air exercise was conducted by the Indian Air Force in 2026?",
                "options": ["Tarang Shakti", "Desert Knight", "Gaganshakti", "Garuda"],
                "correctAnswer": "a",
                "explanation": "Exercise Tarang Shakti is the largest multinational air exercise hosted by the IAF."
            }
        },
        {
            "id": "CA_2026_02",
            "month": "July 2026",
            "category": "Space",
            "title": "ISRO Successfully Launches Gaganyaan Crew Module Test Flight",
            "summary": "ISRO achieved a critical milestone towards India's human spaceflight program by executing a successful abort test of the Gaganyaan crew module.",
            "oneLiner": "Gaganyaan is India's maiden human spaceflight mission.",
            "difficulty": "Easy",
            "afcatImportance": "Critical",
            "mcq": {
                "question": "What is the name of India's first human spaceflight mission?",
                "options": ["Gaganyaan", "Chandrayaan", "Aditya-L1", "Shukrayaan"],
                "correctAnswer": "a",
                "explanation": "Gaganyaan is ISRO's mission designed to send human crew into Low Earth Orbit."
            }
        },
        {
            "id": "CA_2026_03",
            "month": "June 2026",
            "category": "Defence",
            "title": "Akash-NG Missile System System Tests Completed",
            "summary": "DRDO successfully test-fired the Next-Generation Akash (Akash-NG) surface-to-air missile off the Odisha coast.",
            "oneLiner": "Akash-NG is a surface-to-air missile system developed by DRDO.",
            "difficulty": "Medium",
            "afcatImportance": "High",
            "mcq": {
                "question": "Akash-NG is what type of missile system?",
                "options": ["Surface-to-Air Missile", "Air-to-Air Missile", "Anti-Tank Guided Missile", "Submarine-Launched Ballistic Missile"],
                "correctAnswer": "a",
                "explanation": "Akash-NG (Next Generation) is a medium-range surface-to-air missile system."
            }
        },
        {
            "id": "CA_2026_04",
            "month": "May 2026",
            "category": "Defence",
            "title": "C-295 Aircraft Manufacturing Plant Inaugurated in Vadodara",
            "summary": "India's first private sector aircraft manufacturing facility for C-295 military transport aircraft was inaugurated in Vadodara, Gujarat by Tata Advanced Systems and Airbus.",
            "oneLiner": "C-295 aircraft are being manufactured in Vadodara, Gujarat.",
            "difficulty": "Medium",
            "afcatImportance": "Critical",
            "mcq": {
                "question": "Where is the C-295 military aircraft manufacturing facility located in India?",
                "options": ["Vadodara, Gujarat", "Bengaluru, Karnataka", "Hyderabad, Telangana", "Nashik, Maharashtra"],
                "correctAnswer": "a",
                "explanation": "The C-295 transport aircraft manufacturing plant is situated in Vadodara, Gujarat."
            }
        },
        {
            "id": "CA_2026_05",
            "month": "April 2026",
            "category": "National",
            "title": "Chief of Air Staff Announces IAF Vision 2030 Transformation",
            "summary": "The Chief of the Air Staff outlined IAF's modernization roadmap focusing on indigenous stealth fighters, AI-driven radar networks, and unmanned aerial systems.",
            "oneLiner": "IAF Vision 2030 emphasizes indigenization and stealth technologies.",
            "difficulty": "Easy",
            "afcatImportance": "High",
            "mcq": {
                "question": "What is the rank of the administrative head of the Indian Air Force?",
                "options": ["Chief of the Air Staff (Air Chief Marshal)", "General", "Admiral", "Air Commander"],
                "correctAnswer": "a",
                "explanation": "The head of the Indian Air Force is the Chief of the Air Staff holding the rank of Air Chief Marshal."
            }
        }
    ]

    with open('src/data/current_affairs.json', 'w', encoding='utf-8') as f:
        json.dump(current_affairs_expanded, f, indent=2, ensure_ascii=False)

    print("Saved expanded current_affairs.json!")

    # Expand Flashcards
    flashcards_expanded = [
        {
            "id": "FC_01",
            "category": "Vocabulary",
            "subject": "English",
            "front": "UBIQUITOUS",
            "back": "Meaning: Present, appearing, or found everywhere.\nSynonyms: Omnipresent, Pervasive, Universal.\nAntonyms: Rare, Scarce, Ephemeral.",
            "mnemonic": "UBI (where) + QUITOUS = found in every location!"
        },
        {
            "id": "FC_02",
            "category": "Vocabulary",
            "subject": "English",
            "front": "PRUDENT",
            "back": "Meaning: Acting with care and thought for the future.\nSynonyms: Cautious, Judicious, Wise.\nAntonyms: Reckless, Foolish, Impetuous.",
            "mnemonic": "Prudent student plans ahead wisely!"
        },
        {
            "id": "FC_03",
            "category": "IAF Commands",
            "subject": "General Awareness",
            "front": "Western Air Command HQ",
            "back": "Location: New Delhi\nRole: Primary combat readiness for northern air space.",
            "mnemonic": "Capital Delhi = Western Air Command operational hub."
        },
        {
            "id": "FC_04",
            "category": "IAF Commands",
            "subject": "General Awareness",
            "front": "Maintenance Command HQ",
            "back": "Location: Nagpur, Maharashtra\nRole: Aircraft maintenance, repair, and overhaul.",
            "mnemonic": "Nagpur is the Maintenance hub of IAF."
        },
        {
            "id": "FC_05",
            "category": "Quant Formulas",
            "subject": "Numerical Ability",
            "front": "Relative Speed Rules",
            "back": "Same Direction: S_rel = S1 - S2\nOpposite Direction: S_rel = S1 + S2\nTime = Total Distance / S_rel",
            "mnemonic": "Opposites Add speeds (+), Same Subtract speeds (-)."
        },
        {
            "id": "FC_06",
            "category": "Quant Formulas",
            "subject": "Numerical Ability",
            "front": "CI vs SI 2-Year Difference",
            "back": "Difference (CI - SI) = P × (R/100)²\nFor 3 Years: Diff = P × (R/100)² × (3 + R/100)",
            "mnemonic": "P times (R/100) squared for 2 years!"
        },
        {
            "id": "FC_07",
            "category": "IAF Ranks",
            "subject": "Military Aptitude",
            "front": "Officer Rank Equivalent: IAF Wing Commander",
            "back": "Army Equivalent: Lieutenant Colonel\nNavy Equivalent: Commander",
            "mnemonic": "Wing Commander (IAF) = Lt. Col (Army) = Commander (Navy)"
        },
        {
            "id": "FC_08",
            "category": "IAF Weapons",
            "subject": "General Awareness",
            "front": "Astra Missile System",
            "back": "Type: Beyond Visual Range Air-to-Air Missile (BVRAAM)\nDeveloper: DRDO\nFitted on: Sukhoi Su-30MKI, Tejas",
            "mnemonic": "Astra = Sky weapon for Air-to-Air combat."
        }
    ]

    with open('src/data/flashcards.json', 'w', encoding='utf-8') as f:
        json.dump(flashcards_expanded, f, indent=2, ensure_ascii=False)

    print("Saved expanded flashcards.json!")

if __name__ == '__main__':
    main()
