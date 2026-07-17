# DiaSense — Diabetes Risk Awareness System

A wearable-supported machine learning web app that predicts **early diabetes risk**
and turns smart-device data (Fitbit, Apple Watch, Garmin, Samsung, Google Fit, or any
other wearable) into an **awareness score** with personalised lifestyle recommendations.

Built as three simple, independent parts:

| Folder      | What it is                          | Tech                                   |
| ----------- | ----------------------------------- | -------------------------------------- |
| `ml-model/` | The prediction model + Flask API    | Python, scikit-learn, Flask            |
| `server/`   | REST API + database + auth          | Node.js, Express, MongoDB, JWT         |
| `client/`   | The user interface                  | React (Vite), Tailwind CSS, Material UI |

---

## How it works

1. User logs in.
2. User connects a wearable device of their choice (simulated) - or enters data manually.
3. User completes the diabetes assessment form.
4. React sends the answers to the Node API.
5. Node calls the Python model, which predicts **High Risk** or **Low Risk**.
6. Node turns the wearable data into a **0–100 awareness score** + recommendations.
7. The result is shown on screen and saved to MongoDB for later.

---

## Prerequisites

- **Node.js** 18+
- **Python** 3.10+
- **MongoDB** running locally (`mongodb://127.0.0.1:27017`)

---

## Running the project

Open **three terminals**, one per part.

### 1. Machine learning API (`ml-model/`)

```bash
cd ml-model
python -m venv venv                 # first time only
venv\Scripts\activate               # Windows  (mac/linux: source venv/bin/activate)
pip install -r requirements.txt     # first time only

python train.py                     # trains + saves the best model
python app.py                       # serves the model on http://localhost:5001
```

### 2. Backend API (`server/`)

```bash
cd server
npm install                         # first time only
copy .env.example .env              # then edit values if needed
npm run dev                         # http://localhost:5000
```

### 3. Frontend (`client/`)

```bash
cd client
npm install                         # first time only
npm run dev                         # http://localhost:5173
```

Open the client URL, create an account, and take an assessment.

---

## The design configuration file

All fonts, colours and sizes live in **one file**:

```
client/src/config/designConfig.js
```

Change a value there and it updates everywhere - Tailwind utility colours,
Material UI components, and plain CSS all read from it
(see `client/src/theme/`). This is the file to edit to re-brand the whole app.

---

## Project structure

```
diabetes-risk-awareness-system/
├── ml-model/
│   ├── dataset/        UCI Early Stage Diabetes dataset
│   ├── model/          saved trained model (.joblib)
│   ├── config.py       feature list + encoding (shared)
│   ├── train.py        compares Logistic Regression / Decision Tree / Random Forest
│   ├── predict.py      loads the model and predicts
│   └── app.py          Flask API (/predict, /health)
├── server/
│   ├── config/         MongoDB connection
│   ├── controllers/    request handlers
│   ├── middleware/     auth + error handling
│   ├── models/         User, Assessment (Mongoose)
│   ├── routes/         API routes
│   ├── services/       ML client, wearable devices, awareness score
│   └── server.js       entry point
└── client/
    └── src/
        ├── config/     designConfig.js  (single design source)
        ├── theme/      MUI theme + CSS variable applier
        ├── components/ common, layout, ui
        ├── context/    AuthContext
        ├── layouts/    AppLayout (sidebar + topbar)
        ├── pages/      Login, Dashboard, Assessment, Result, History, Profile, 404
        ├── routes/     route definitions
        ├── services/   API calls (axios)
        └── utils/      constants + formatters
```

---

## Notes

- **Wearable devices** are provider-agnostic — the user picks their device
  (Fitbit, Apple Watch, Garmin, Samsung, Google Fit, or Other). Each real
  provider has its own OAuth flow, so to keep the project runnable
  `server/services/wearableService.js` returns simulated metrics for the chosen
  device. Add a real per-provider fetcher in that file to go live.
- This system is for **awareness only** and is **not** a medical diagnosis.
