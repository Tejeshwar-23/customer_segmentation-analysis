<<<<<<< HEAD
# customer_segmentation-analysis
=======
# Customer Segmentation Analysis

This project performs customer segmentation using clustering techniques (K-Means) to help businesses identify distinct groups within their customer base for targeted marketing.

## Project Structure

- `backend/`: Flask API for model serving and CSV processing.
- `frontend/`: HTML/JS user interface for uploading data and viewing results.
- `customer_segmentation_data.csv`: Sample dataset for training and testing.
- `retrain_model.py`: Script to retrain the segmentation model.
- `customer_segmentation.ipynb`: Jupyter notebook with EDA and model development.

## Getting Started

### Prerequisites

- Python 3.8+
- pip

### Installation

1. Clone the repository or download the source code.
2. Navigate to the project directory:
   ```bash
   cd customer_segmentaion
   ```
3. Install the required dependencies:
   ```bash
   pip install -r backend/requirements.txt
   ```

## Running the Program

The application consists of a Flask backend and a static frontend.

### 1. Start the Backend

1. Open a terminal and navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Run the Flask application:
   ```bash
   python app.py
   ```
   The backend will start at `http://127.0.0.1:5000`.

### 2. Start the Frontend

The frontend is a static web page that communicates with the backend.

- Simply open `frontend/index.html` in your web browser.
- Alternatively, you can use a local web server like Live Server (VS Code extension) or run:
  ```bash
  python -m http.server 8000
  ```
  Then navigate to `http://127.0.0.1:8000/frontend/index.html`.

## How to Use

1. Ensure the backend is running.
2. Open the frontend in your browser.
3. Click "Upload CSV" and select `customer_segmentation_data.csv` (or any CSV with the required columns).
4. View the cluster assignments and summary statistics on the dashboard.

## (Optional) Retraining the Model

If you have new data and want to update the segmentation model:

1. Update `customer_segmentation_data.csv`.
2. Run the retraining script:
   ```bash
   python retrain_model.py
   ```
   This will update `backend/customer_segmentation_pipeline.pkl`.
>>>>>>> db14a6b (Initial commit with README and Academic Report)
