# Generates the DiaSense implementation report as a Word document.
from docx import Document
from docx.shared import Pt, RGBColor, Inches
from docx.enum.text import WD_ALIGN_PARAGRAPH

doc = Document()

# ---- Base styles ----------------------------------------------------------
normal = doc.styles["Normal"]
normal.font.name = "Calibri"
normal.font.size = Pt(11)

BRAND = RGBColor(0x4F, 0x46, 0xE5)  # indigo, matches the app

def h1(text):
    p = doc.add_heading(text, level=1)
    for r in p.runs:
        r.font.color.rgb = BRAND
    return p

def h2(text):
    return doc.add_heading(text, level=2)

def para(text=""):
    return doc.add_paragraph(text)

def bullet(text):
    return doc.add_paragraph(text, style="List Bullet")

def number(text):
    return doc.add_paragraph(text, style="List Number")

def code(text):
    p = doc.add_paragraph()
    run = p.add_run(text)
    run.font.name = "Consolas"
    run.font.size = Pt(10)
    return p

# ---- Cover ----------------------------------------------------------------
title = doc.add_heading("DiaSense", level=0)
title.alignment = WD_ALIGN_PARAGRAPH.CENTER
for r in title.runs:
    r.font.color.rgb = BRAND

sub = doc.add_paragraph("A Wearable-Supported Machine Learning System for Early Diabetes Risk Awareness")
sub.alignment = WD_ALIGN_PARAGRAPH.CENTER
sub.runs[0].bold = True
sub.runs[0].font.size = Pt(13)

meta = doc.add_paragraph("Implementation Report - written in simple language to support the dissertation")
meta.alignment = WD_ALIGN_PARAGRAPH.CENTER
meta.runs[0].italic = True

doc.add_paragraph()

# ---- 1. Introduction ------------------------------------------------------
h1("1. Introduction")
para(
    "DiaSense is a web application that helps a person understand their risk of "
    "early-stage diabetes. The user answers a short health questionnaire and "
    "(optionally) connects a smart wearable device. The application uses a machine "
    "learning model to predict whether the person is at High Risk or Low Risk, and "
    "then uses the wearable data to produce an 'awareness score' and a set of "
    "personalised lifestyle recommendations."
)
para(
    "This document explains, in plain English, everything that was implemented in the "
    "code: how the prediction is made, what each number on the result screen means, "
    "how it is calculated, which machine learning algorithm was chosen and why, and "
    "how the recommendations are generated."
)

# ---- 2. System overview ---------------------------------------------------
h1("2. System Overview")
para("The system is built from three separate parts that talk to each other:")

table = doc.add_table(rows=1, cols=3)
table.style = "Light Grid Accent 1"
hdr = table.rows[0].cells
hdr[0].text = "Part"
hdr[1].text = "What it does"
hdr[2].text = "Technology"
rows = [
    ("Frontend (client)", "The user interface shown in the browser.", "React (Vite), Tailwind CSS, Material UI"),
    ("Backend (server)", "Handles logins, saves data, and connects the frontend to the model.", "Node.js, Express, MongoDB, JWT"),
    ("Machine Learning API", "Trains the model and makes the actual prediction.", "Python, scikit-learn, Flask"),
]
for a, b, c in rows:
    cells = table.add_row().cells
    cells[0].text = a
    cells[1].text = b
    cells[2].text = c

para()
para(
    "Keeping the machine learning part in Python (the standard language for data "
    "science) and the web part in JavaScript is a common professional setup. The "
    "backend acts as the bridge between them."
)

# ---- 3. How it works end to end ------------------------------------------
h1("3. How the System Works (Step by Step)")
para("When a user completes an assessment, this is what happens behind the scenes:")
steps = [
    "The user logs in to their account.",
    "The user optionally connects a wearable device (Fitbit, Apple Watch, Garmin, Samsung, Google Fit, or Other).",
    "The user fills in the diabetes assessment form (symptoms + wearable metrics).",
    "The React frontend sends the answers to the Node.js backend.",
    "The backend forwards the symptom answers to the Python machine learning model.",
    "The model predicts 'High Risk' or 'Low Risk' and returns a confidence value.",
    "The backend calculates the awareness score from the wearable data.",
    "The backend generates personalised recommendations.",
    "Everything is saved to the MongoDB database.",
    "The result screen displays the prediction, confidence, wearable summary, awareness score and recommendations.",
]
for s in steps:
    number(s)

# ---- 4. Dataset -----------------------------------------------------------
h1("4. The Dataset")
para(
    "The model was trained on the UCI 'Early Stage Diabetes Risk Prediction' dataset. "
    "It contains 520 real patient records. Each record has a set of yes/no symptom "
    "answers, the person's age and gender, and a final label saying whether that "
    "person was diagnosed as Positive (has diabetes) or Negative (does not)."
)
para(
    "From this dataset the application uses 15 inputs (features). These are the same "
    "questions the user answers in the assessment form:"
)
para("Age, Gender, Polyuria (excessive urination), Polydipsia (excessive thirst), "
     "Sudden weight loss, Weakness, Polyphagia (excessive hunger), Visual blurring, "
     "Itching, Irritability, Delayed healing, Partial paresis (muscle weakness), "
     "Muscle stiffness, Alopecia (hair loss), and Obesity.")
para(
    "Before training, all answers are converted into numbers so the computer can use "
    "them: 'Yes' becomes 1 and 'No' becomes 0; 'Male' becomes 1 and 'Female' becomes 0; "
    "and the final label 'Positive' becomes 1 and 'Negative' becomes 0."
)

# ---- 5. Machine learning model -------------------------------------------
h1("5. The Machine Learning Model")

h2("5.1 Which algorithms were compared")
para(
    "The project did not just pick one algorithm blindly. As the specification asked, "
    "three different classification algorithms were trained and compared:"
)
bullet("Logistic Regression - a simple, fast statistical method for yes/no style predictions.")
bullet("Decision Tree - asks a series of yes/no questions to reach a decision, like a flowchart.")
bullet("Random Forest - builds many decision trees and combines their votes for a more reliable answer.")

h2("5.2 How the model is trained")
para(
    "The dataset is split into two parts: 80% is used to teach (train) the model, and "
    "20% is kept aside to test how well it performs on data it has never seen. The split "
    "is 'stratified', which means both parts keep the same balance of Positive and "
    "Negative cases. A fixed random seed (42) is used so the results are the same every "
    "time the training is run (this makes the work reproducible)."
)
para(
    "Each of the three algorithms is trained, and then each one is tested on the 20% "
    "test data. The accuracy (percentage of correct predictions) is measured for each:"
)

t2 = doc.add_table(rows=1, cols=2)
t2.style = "Light Grid Accent 1"
t2.rows[0].cells[0].text = "Algorithm"
t2.rows[0].cells[1].text = "Test Accuracy"
for a, b in [("Logistic Regression", "93.3%"), ("Decision Tree", "99.0%"), ("Random Forest", "100%")]:
    c = t2.add_row().cells
    c[0].text = a
    c[1].text = b

para()
para(
    "The code automatically selects the algorithm with the highest test accuracy and "
    "saves it for future predictions. It also saves the model's name, its accuracy, and "
    "the exact order of the 15 features, so predictions always use the data in the same "
    "way the model was trained."
)

h2("5.3 Which model was used for prediction, and why")
para(
    "Random Forest achieved the highest accuracy, so it is the model used to make "
    "predictions in the application. Random Forest was a strong choice for several reasons:"
)
bullet("It combines many decision trees, so it is more accurate and stable than a single tree.")
bullet("It reduces 'overfitting' (memorising the training data instead of learning general patterns).")
bullet("It handles the yes/no symptom data very well and captures complex relationships between symptoms.")
bullet("It can also tell us which symptoms are most important for the prediction.")
para(
    "Important honesty note for the dissertation: the 100% test accuracy is partly "
    "because the dataset is small (520 records) and the symptoms are very strongly "
    "linked to the diagnosis. On a larger, more varied population the accuracy would "
    "likely be a little lower. This is worth mentioning as a limitation."
)

h2("5.4 Why compare three algorithms instead of picking one?")
para(
    "Comparing several algorithms is good scientific practice. It lets us justify our "
    "choice with evidence (measured accuracy) rather than assumption, and it shows the "
    "selected model is genuinely the best performer for this dataset."
)

# ---- 6. The prediction and its numbers -----------------------------------
h1("6. The Prediction and What Each Number Means")

h2("6.1 The risk prediction (High Risk / Low Risk)")
para(
    "When the user's answers are sent to the model, the model outputs a single decision: "
    "1 means 'High Risk' and 0 means 'Low Risk'. This is shown clearly at the top of the "
    "result screen. The machine learning prediction is the core output and is never "
    "changed by anything else in the system."
)

h2("6.2 What is Prediction Confidence and how is it calculated?")
para(
    "Prediction confidence tells the user how sure the model is about its decision. It is "
    "shown as a percentage (for example, 92.5%)."
)
para(
    "The model does not only give a yes/no answer; it also produces a probability for each "
    "class. For example, it might say there is a 92.5% chance of High Risk and a 7.5% chance "
    "of Low Risk. The confidence shown is simply the probability of the class the model "
    "chose, turned into a percentage:"
)
code("confidence = probability_of_predicted_class x 100")
para(
    "So if the model predicts 'High Risk' with a probability of 0.925, the confidence is "
    "92.5%. In Random Forest this probability comes from the proportion of the internal "
    "decision trees that voted for that class."
)
para(
    "Note: confidence is different from accuracy. Accuracy describes how good the model is "
    "overall (measured during testing). Confidence describes how sure the model is about "
    "one single prediction."
)

h2("6.3 What does the 'Model' shown in the report mean?")
para(
    "On the result screen, next to the confidence, the report shows the model name, for "
    "example 'Model: Random Forest'. This is simply the name of the machine learning "
    "algorithm that produced the prediction."
)
para(
    "It is displayed for transparency, so the user (and the examiner) can see exactly which "
    "algorithm made the decision. Because the system automatically selects the best model "
    "during training and saves its name, this field will always show whichever algorithm is "
    "currently the best performer."
)

# ---- 7. Awareness score ---------------------------------------------------
h1("7. The Awareness Score")

h2("7.1 What is the awareness score?")
para(
    "The awareness score is a number from 0 to 100 that reflects how healthy the user's "
    "recent lifestyle habits are, based on their wearable device data. A higher score means "
    "healthier daily habits."
)
para(
    "It is important to understand that the awareness score does NOT change the diabetes "
    "prediction. The prediction comes only from the symptoms and the machine learning model. "
    "The awareness score is an extra, separate layer that adds lifestyle awareness on top of "
    "the medical prediction."
)

h2("7.2 What data is used?")
para("The score is calculated from four wearable metrics:")
bullet("Daily steps")
bullet("Sleep duration (hours)")
bullet("Average heart rate (bpm)")
bullet("Active minutes")

h2("7.3 How is the awareness score calculated?")
para(
    "Each of the four metrics is first turned into its own small score from 0 to 100, by "
    "comparing it to a healthy target. The healthy targets used are: 8,000 steps, 7.5 hours "
    "of sleep, 30 active minutes, and a resting heart rate around 80 bpm."
)
para("The four small scores are calculated like this:")
code(
    "Steps score  = (steps / 8000) x 100\n"
    "Sleep score  = 100 - (difference from 7.5 hours) x 20\n"
    "Active score = (active minutes / 30) x 100\n"
    "Heart score  = 100 - (heart rate above 80) x 3"
)
para("Every small score is kept within the range 0 to 100 (it cannot go below 0 or above 100).")
para(
    "The four scores are then combined into one final score using weights. Steps and sleep "
    "are considered most important, so they carry the most weight:"
)
code(
    "Awareness = Steps x 30% + Sleep x 30% + Active x 25% + Heart x 15%"
)
para("The final number is rounded to a whole number.")

h2("7.4 A worked example")
para("Suppose a user has: 3,250 steps, 5.75 hours of sleep, 84 bpm heart rate and 22 active minutes.")
bullet("Steps score  = 3250 / 8000 x 100 = 40.6")
bullet("Sleep score  = 100 - (7.5 - 5.75) x 20 = 100 - 35 = 65")
bullet("Active score = 22 / 30 x 100 = 73.3")
bullet("Heart score  = 100 - (84 - 80) x 3 = 100 - 12 = 88")
para("Combined with the weights:")
code("40.6 x 0.30 + 65 x 0.30 + 73.3 x 0.25 + 88 x 0.15 = 63.2  ->  Awareness score = 63")

# ---- 8. Recommendations ---------------------------------------------------
h1("8. How Personalised Recommendations Are Generated")
para(
    "After the prediction and awareness score are ready, the system builds a list of "
    "personalised recommendations. These are created using simple rules that check the "
    "user's wearable data and their risk level:"
)
bullet("If daily steps are below 8,000 -> suggest walking at least 8,000 steps a day.")
bullet("If sleep is below 7 hours or above 8 hours -> suggest aiming for 7-8 hours of sleep.")
bullet("If active minutes are below 30 -> suggest keeping up regular physical activity.")
para("The health advice at the end depends on the model's risk level:")
bullet("If the risk is High -> advise monitoring blood glucose and consulting a healthcare professional.")
bullet("If the risk is Low -> encourage the user to keep up their healthy habits and reassess later.")
para(
    "Because these rules react to each user's own data, two different users will usually "
    "receive different recommendations. This is what makes them 'personalised'."
)

# ---- 9. Wearable integration ---------------------------------------------
h1("9. Wearable Device Integration")
para(
    "The application is not tied to a single brand. The user can choose any supported "
    "device: Fitbit, Apple Watch, Garmin, Samsung Galaxy Watch, Google Fit, or 'Other'."
)
para(
    "Every real wearable brand uses its own secure login process (OAuth 2.0) and requires "
    "official developer credentials. To keep the project fully runnable for demonstration "
    "without those credentials, the system currently generates realistic simulated wearable "
    "data that varies each time, so the awareness score changes naturally. The code is "
    "organised so that a real device connection can be added later by replacing a single "
    "function, without changing the rest of the application."
)

# ---- 10. Accounts and security -------------------------------------------
h1("10. User Accounts and Security")
para("The system includes secure user accounts:")
bullet("Passwords are never stored as plain text. They are 'hashed' using bcrypt before saving.")
bullet("When a user logs in, the server gives them a JSON Web Token (JWT) that proves who they are.")
bullet("Protected pages and data can only be accessed with a valid token, so users can only see their own assessments.")

# ---- 11. Data storage -----------------------------------------------------
h1("11. Data Storage")
para("Data is stored in a MongoDB database using two main collections:")
bullet("Users - name, email, hashed password, and which wearable device is connected.")
bullet("Assessments - the symptom answers, wearable metrics, the prediction, the confidence, "
       "the awareness score and the recommendations, with the date. This is what powers the "
       "Assessment History page.")

# ---- 12. Design system ----------------------------------------------------
h1("12. Design System (Consistent, Modern Look)")
para(
    "All colours, fonts and sizes are defined in a single design configuration file. "
    "Changing one value there updates the whole application at once - the buttons, the "
    "text, the charts and the cards. This keeps the look consistent and makes the app easy "
    "to re-brand. The interface uses a modern style with gradients, rounded cards and "
    "smooth animations to feel premium and friendly."
)

# ---- 13. Example result screen -------------------------------------------
h1("13. Example Result (What the User Sees)")
para("A typical result screen shows all of the following together:")
t3 = doc.add_table(rows=1, cols=2)
t3.style = "Light Grid Accent 1"
t3.rows[0].cells[0].text = "Item"
t3.rows[0].cells[1].text = "Example"
for a, b in [
    ("Machine Learning Prediction", "High Risk"),
    ("Prediction Confidence", "92.5%"),
    ("Model Used", "Random Forest"),
    ("Today's Steps", "3,250"),
    ("Sleep Duration", "5h 45m"),
    ("Average Heart Rate", "84 bpm"),
    ("Active Minutes", "22 min"),
    ("Awareness Score", "63 / 100"),
    ("Recommendations", "Walk more, sleep 7-8 hours, stay active, consult a professional"),
]:
    c = t3.add_row().cells
    c[0].text = a
    c[1].text = b

# ---- 14. Limitations and future work -------------------------------------
h1("14. Limitations and Future Work")
para("Points worth noting honestly in the dissertation:")
bullet("The dataset is small (520 records), so the very high accuracy may be optimistic for the general population.")
bullet("Wearable data is currently simulated; connecting a real device is the natural next step.")
bullet("The tool is for awareness only and is not a medical diagnosis.")
para("Possible future improvements:")
bullet("Connect real wearable APIs (for example, the newer Google Health API).")
bullet("Add charts showing how risk and awareness change over time.")
bullet("Add email notifications and a doctor dashboard.")
bullet("Deploy the application online (cloud hosting).")

# ---- Save ----------------------------------------------------------------
import os
out = os.path.join(os.path.dirname(__file__), "DiaSense_Implementation_Report.docx")
doc.save(out)
print("Saved:", out)
