import pandas as pd
import joblib
from sklearn.preprocessing import StandardScaler
from sklearn.cluster import KMeans
from sklearn.pipeline import Pipeline
from sklearn.compose import ColumnTransformer

# Load data
df = pd.read_csv("customer_segmentation_data.csv")

# Define features
numeric_features = [
    'age',
    'income',
    'spending_score',
    'membership_years',
    'purchase_frequency',
    'last_purchase_amount'
]

# Create preprocessor
preprocessor = ColumnTransformer(
    transformers=[
        ('num', StandardScaler(), numeric_features)
    ]
)

# Create pipeline
# Using 4 clusters as identified in the notebook
pipeline = Pipeline(steps=[
    ('preprocessor', preprocessor),
    ('clusterer', KMeans(n_clusters=4, random_state=42, n_init=10))
])

# Fit pipeline
pipeline.fit(df[numeric_features])

# Save pipeline
joblib.dump(pipeline, "backend/customer_segmentation_pipeline.pkl")
print("New pipeline saved to backend/customer_segmentation_pipeline.pkl")
