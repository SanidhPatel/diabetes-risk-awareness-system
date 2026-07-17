"""
Single source of truth for the model's input features.

Both training (train.py) and prediction (predict.py / app.py) import this file
so the feature order and encoding can never drift apart.

Each feature declares:
  - key    : the clean name the API / React form uses (snake_case)
  - column : the matching column name in the UCI CSV dataset
  - type   : how the value is encoded into a number for the model
"""

# ---------------------------------------------------------------------------
# Feature definition (order here == column order fed to the model)
# ---------------------------------------------------------------------------
FEATURES = [
    {"key": "age",                "column": "Age",                "type": "number"},
    {"key": "gender",             "column": "Gender",             "type": "gender"},
    {"key": "polyuria",           "column": "Polyuria",           "type": "binary"},
    {"key": "polydipsia",         "column": "Polydipsia",         "type": "binary"},
    {"key": "sudden_weight_loss", "column": "sudden weight loss", "type": "binary"},
    {"key": "weakness",           "column": "weakness",           "type": "binary"},
    {"key": "polyphagia",         "column": "Polyphagia",         "type": "binary"},
    {"key": "visual_blurring",    "column": "visual blurring",    "type": "binary"},
    {"key": "itching",            "column": "Itching",            "type": "binary"},
    {"key": "irritability",       "column": "Irritability",       "type": "binary"},
    {"key": "delayed_healing",    "column": "delayed healing",    "type": "binary"},
    {"key": "partial_paresis",    "column": "partial paresis",    "type": "binary"},
    {"key": "muscle_stiffness",   "column": "muscle stiffness",   "type": "binary"},
    {"key": "alopecia",           "column": "Alopecia",           "type": "binary"},
    {"key": "obesity",            "column": "Obesity",            "type": "binary"},
]

TARGET_COLUMN = "class"          # "Positive" / "Negative" in the CSV
FEATURE_KEYS = [f["key"] for f in FEATURES]

# Where artefacts live (relative to this folder)
MODEL_PATH = "model/diabetes_model.joblib"
DATASET_PATH = "dataset/diabetes_data_upload.csv"


# ---------------------------------------------------------------------------
# Encoding helpers (shared by trainer and predictor)
# ---------------------------------------------------------------------------
def encode_binary(value):
    """Yes/No, true/false, 1/0 -> 1 or 0."""
    if isinstance(value, str):
        return 1 if value.strip().lower() in ("yes", "true", "positive", "1") else 0
    return 1 if value else 0


def encode_gender(value):
    """Male -> 1, Female -> 0 (accepts 1/0 too)."""
    if isinstance(value, str):
        return 1 if value.strip().lower() in ("male", "m", "1") else 0
    return 1 if value else 0


def encode_value(feature, value):
    """Encode one raw value according to its feature type."""
    if feature["type"] == "number":
        return float(value)
    if feature["type"] == "gender":
        return encode_gender(value)
    return encode_binary(value)


def encode_record(record):
    """
    Turn a dict of API values into an ordered feature vector.
    Example input: {"age": 45, "gender": "Male", "polyuria": "Yes", ...}
    """
    return [encode_value(f, record.get(f["key"])) for f in FEATURES]
