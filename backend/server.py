from flask import Flask, request, jsonify
from flask_cors import CORS
import products_dao
import uom_dao
import order_dao
import json
from sql_connection import get_sql_connection

app = Flask(__name__)
CORS(app)

connection = get_sql_connection()

@app.route('/getUOM', methods=['GET'])

def get_uom():
    response = uom_dao.get_uoms(connection)
    return jsonify(response), 200


@app.route('/getAllOrders', methods=['GET'])
def get_all_orders():
    response = order_dao.get_all_orders(connection)
    return jsonify(response), 200

@app.route('/insertOrder', methods=['POST'])
def insert_order():
    try:
        request_payload = request.get_json(force=True)  # force ensures JSON is parsed
        order_id = order_dao.insert_order(connection, request_payload)
        return jsonify({'order_id': order_id}), 201
    except Exception as e:
        print("Error:", e)
        return jsonify({'error': str(e)}), 500
        
@app.route('/getProducts', methods=['GET'])

def get_products():
    products = products_dao.get_all_products(connection)
    return  jsonify(products), 200

@app.route('/insertProduct', methods=['POST'])
def insert_product():
    if not request.is_json:
        return jsonify({'error': 'Request must be JSON'}), 400

    data = request.get_json()

    if 'product_name' not in data or 'uom_id' not in data or 'price_per_unit' not in data:
        return jsonify({'error': 'Missing required fields'}), 400

    try:
        product_id = products_dao.insert_new_product(connection, data)
        return jsonify({'product_id': product_id}), 201
    except Exception as e:
        print("INSERT PRODUCT ERROR:", e)
        return jsonify({'error': str(e)}), 500

@app.route('/deleteProduct', methods=['POST'])
def delete_product():
    if not request.is_json:
        return jsonify({'error': 'Request must be JSON'}), 400

    data = request.get_json()

    if 'product_id' not in data:
        return jsonify({'error': 'product_id is required'}), 400

    try:
        deleted_id = products_dao.delete_product(connection, data['product_id'])
        return jsonify({'product_id': deleted_id}), 200
    except Exception as e:
        print("DELETE PRODUCT ERROR:", e)
        return jsonify({'error': str(e)}), 500


if __name__ == "__main__":
    print("Starting Python Flask Server For Grocery Store Management System")
    app.run(port=5000)