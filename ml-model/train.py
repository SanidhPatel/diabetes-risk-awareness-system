"""
Train and compare three models on the UCI Early Stage Diabetes dataset,
then save the best performing one for the API to use.

Run:  python train.py
"""

import joblib
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression
from sklearn.tree import DecisionTreeClassifier
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score

import config


def load_dataset():
    """Read the CSV and encode every column into numbers."""
    df = pd.read_csv(config.DATASET_PATH)

    # Build the feature matrix in the exact order defined in config.FEATURES
    data = {}
    for feature in config.FEATURES:
        raw = df[feature["column"]]
        data[feature["key"]] = raw.apply(lambda v: config.encode_value(feature, v))

    X = pd.DataFrame(data, columns=config.FEATURE_KEYS)
    y = df[config.TARGET_COLUMN].apply(config.encode_binary)  # Positive -> 1
    # Return plain arrays so the model isn't tied to pandas column names
    # (predict.py feeds it a simple list in the same order).
    return X.to_numpy(), y.to_numpy()


def train():
    X, y = load_dataset()
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42, stratify=y
    )

    # The three models the specification asks us to compare
    candidates = {
        "Logistic Regression": LogisticRegression(max_iter=1000),
        "Decision Tree": DecisionTreeClassifier(random_state=42),
        "Random Forest": RandomForestClassifier(n_estimators=200, random_state=42),
    }

    print("Comparing models:\n" + "-" * 40)
    results = {}
    for name, model in candidates.items():
        model.fit(X_train, y_train)
        accuracy = accuracy_score(y_test, model.predict(X_test))
        results[name] = {"model": model, "accuracy": accuracy}
        print(f"{name:<22} accuracy: {accuracy:.3f}")

    # Pick the winner
    best_name = max(results, key=lambda n: results[n]["accuracy"])
    best = results[best_name]
    print("-" * 40)
    print(f"Best model: {best_name} ({best['accuracy']:.3f})")

    # Save the model together with the feature order it was trained on
    joblib.dump(
        {
            "model": best["model"],
            "model_name": best_name,
            "accuracy": round(best["accuracy"], 3),
            "features": config.FEATURE_KEYS,
        },
        config.MODEL_PATH,
    )
    print(f"Saved -> {config.MODEL_PATH}")


if __name__ == "__main__":
    train()
