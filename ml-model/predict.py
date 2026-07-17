"""
Load the trained model and make predictions.

Reusable from anywhere:
    from predict import predict
    result = predict({"age": 45, "gender": "Male", "polyuria": "Yes", ...})
"""

import os
import joblib

import config

_bundle = None  # cached model so we only load from disk once


def _load_bundle():
    global _bundle
    if _bundle is None:
        if not os.path.exists(config.MODEL_PATH):
            raise FileNotFoundError(
                "Model not found. Run 'python train.py' first."
            )
        _bundle = joblib.load(config.MODEL_PATH)
    return _bundle


def predict(record):
    """
    record: dict of feature values using the keys in config.FEATURE_KEYS.
    Returns: dict with the risk label, confidence and model name.
    """
    bundle = _load_bundle()
    model = bundle["model"]

    features = [config.encode_record(record)]
    label = int(model.predict(features)[0])            # 1 = High Risk, 0 = Low Risk
    probability = model.predict_proba(features)[0][label]

    return {
        "risk": "High Risk" if label == 1 else "Low Risk",
        "riskLevel": "High" if label == 1 else "Low",
        "confidence": round(float(probability) * 100, 1),   # percentage
        "model": bundle["model_name"],
    }


if __name__ == "__main__":
    # Quick manual test
    sample = {
        "age": 48, "gender": "Male", "polyuria": "Yes", "polydipsia": "Yes",
        "sudden_weight_loss": "No", "weakness": "Yes", "polyphagia": "No",
        "visual_blurring": "No", "itching": "Yes", "irritability": "No",
        "delayed_healing": "Yes", "partial_paresis": "No",
        "muscle_stiffness": "Yes", "alopecia": "No", "obesity": "No",
    }
    print(predict(sample))
