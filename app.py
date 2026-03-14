from flask import Flask, request, jsonify, send_from_directory
import time
import bisect
import random

app = Flask(__name__)

# Generate product data
categories = ["Electronics", "Clothing", "Books", "Home", "Sports"]
products = [{"id": i, "name": f"Product-{i:06d}", "category": random.choice(categories), "price": (i * 37) % 10000}
            for i in range(100000)]
products_sorted = sorted(products, key=lambda p: p["name"])
product_names_sorted = [p["name"] for p in products_sorted]

@app.route('/')
def index():
    pass

@app.route('/search/id')
def search_by_id():
    pass

@app.route('/search/name')
def search_by_name():
    pass

@app.route('/search/duplicates')
def search_duplicates():
    pass

if __name__ == '__main__':
    app.run(debug=True)