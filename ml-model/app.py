"""
Small Flask API that exposes the trained model to the Node.js backend.

Run:  python app.py   (serves on http://localhost:5001)
"""

from flask import Flask, request, jsonify
from flask_cors import CORS

import config
from predict import predict

app = Flask(__name__)
CORS(app)


@app.get("/health")
def health():
    return jsonify({"status": "ok"})


@app.post("/predict")
def predict_route():
    record = request.get_json(silent=True) or {}

    # Make sure every expected feature was provided
    missing = [k for k in config.FEATURE_KEYS if k not in record]
    if missing:
        return jsonify({"error": "Missing fields", "fields": missing}), 400

    try:
        return jsonify(predict(record))
    except FileNotFoundError as e:
        return jsonify({"error": str(e)}), 503
    except Exception as e:  # noqa: BLE001 - surface any encoding/model error
        return jsonify({"error": str(e)}), 400


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5001, debug=True)
