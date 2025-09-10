from flask import Flask, send_from_directory, jsonify
import pandas as pd

app = Flask(__name__)

# Load vocabulary data from the Excel file
def load_vocabulary():
    df = pd.read_excel('src/data/experienced-practice.xlsx')
    return df.to_dict(orient='records')

@app.route('/api/vocabulary', methods=['GET'])
def get_vocabulary():
    vocabulary = load_vocabulary()
    return jsonify(vocabulary)

@app.route('/<path:path>', methods=['GET'])
def serve_static(path):
    return send_from_directory('src/assets', path)

if __name__ == '__main__':
    app.run(debug=True)