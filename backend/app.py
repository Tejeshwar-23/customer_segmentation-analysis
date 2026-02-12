from flask import Flask, request, jsonify
from flask_cors import CORS
import pandas as pd
import joblib
import os

# Initialize Flask
app = Flask(__name__)
CORS(app)

# Load trained segmentation pipeline
# Ensure we are in the backend directory or point specifically to it
model_path = os.path.join(os.path.dirname(__file__), "customer_segmentation_pipeline.pkl")
pipeline = joblib.load(model_path)

@app.route("/")
def home():
    return "Customer Segmentation Backend Running"

@app.route("/segment", methods=["POST"])
def segment_customers():
    """
    Accepts a CSV file, applies clustering pipeline,
    and returns cluster assignments + summary.
    """
    if 'file' not in request.files:
        return jsonify({"error": "No file uploaded"}), 400

    # Read uploaded CSV
    file = request.files["file"]
    try:
        df = pd.read_csv(file)
        
        # Predict clusters
        clusters = pipeline.predict(df)
        df["Cluster"] = clusters

        # Build response
        response = {
            "success": True,
            "total_customers": len(df),
            "cluster_distribution": df["Cluster"].value_counts().to_dict(),
            "sample_output": df.head(10).to_dict(orient="records")
        }
    except Exception as e:
        return jsonify({"success": False, "error": str(e)}), 500

    return jsonify(response)

if __name__ == "__main__":
    app.run(debug=True, port=5000)
