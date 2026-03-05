from flask import Flask, jsonify
import os, socket
app = Flask(__name__)

@app.route('/health')
def health():
    return jsonify({'status':'ok','service':'api','host':socket.gethostname()})

@app.route('/data')
def data():
    return jsonify({'records':[{'id':1,'value':'alpha'},{'id':2,'value':'beta'}]})

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=8080)
