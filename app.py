from flask import Flask, render_template, request
import pickle
import pandas as pd
import numpy as np

app = Flask(__name__)

# Saved model load kar lo
model = pickle.load(open("loan_model.pkl", "rb"))

# Home route
@app.route("/")
def home():
    return render_template("index.html")

# Predict route
@app.route("/predict", methods=["POST"])
def predict():
    # User input le rahe hain
    try:
        person_age = float(request.form["person_age"])
        person_income = float(request.form["person_income"])
        person_emp_exp = int(request.form["person_emp_exp"])
        person_home_ownership = int(request.form["person_home_ownership"])
        loan_amnt = float(request.form["loan_amnt"])
        loan_intent = int(request.form["loan_intent"])
        loan_int_rate = float(request.form["loan_int_rate"])
        loan_percent_income = float(request.form["loan_percent_income"])
        cb_person_cred_hist_length = float(request.form["cb_person_cred_hist_length"])
        credit_score = int(request.form["credit_score"])
        previous_loan_defaults_on_file = int(request.form["previous_loan_defaults_on_file"])

        # Input ko dataframe me convert karo
        input_data = pd.DataFrame([[person_age, person_income, person_emp_exp,
                                    person_home_ownership, loan_amnt, loan_intent,
                                    loan_int_rate, loan_percent_income,
                                    cb_person_cred_hist_length, credit_score,
                                    previous_loan_defaults_on_file]],
                                  columns=["person_age","person_income","person_emp_exp",
                                           "person_home_ownership","loan_amnt","loan_intent",
                                           "loan_int_rate","loan_percent_income",
                                           "cb_person_cred_hist_length","credit_score",
                                           "previous_loan_defaults_on_file"])

        # Prediction kar do
        prediction = model.predict(input_data)[0]

        # Result ko human readable banaye
        if prediction == 1:
            result = "Loan Approved ✅"
        else:
            result = "Loan Rejected ❌"

        return render_template("index.html", prediction_text=result)

    except Exception as e:
        return f"Error: {e}"

# Run the app
if __name__ == "__main__":
    app.run(debug=True)