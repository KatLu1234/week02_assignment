from fastapi import FastAPI
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
import time
import uvicorn
import random

# 데이터 생성
name_category = [
    # (name, category, min_price, max_price)
    ("laptop", "electronics", 1000000, 2000000), 
    ("smartphone", "electronics", 500000, 1000000), 
    ("book", "stationery", 10000, 50000), 
    ("notebook", "stationery", 3000, 8000), 
]
products = [
    {
        "id": i,
        "name": f"{name_category[i % len(name_category)][0]}",
        "category": name_category[i % len(name_category)][1],
        "price": random.randint(
            name_category[i % len(name_category)][2],
            name_category[i % len(name_category)][3]
        )
    }
    for i in range(10000)
]

# methods
def execution_time(func, *args):
    start = time.perf_counter() 
    result = func(*args)  
    end = time.perf_counter()

    return result, end - start

def id_lookup(id:int):
    if id < 0 or id >= len(products):
        return None
    return products[id]

def name_search(q:str):
    result = []
    for product in products:
        if q == product["name"]:
            result.append(product)
    return result


def find_duplicates():
    duplicated_name = set()
    for product_1 in products:
        for product_2 in products:
            if product_1["name"] == product_2["name"] and product_1["id"] != product_2["id"]:
                duplicated_name.add(product_1["name"])
    return list(duplicated_name)

# FastAPI 인스턴스 생성
app = FastAPI()
app.mount("/static", StaticFiles(directory="static", html=True), name="static")

# 루트 경로('/') 정의
@app.get("/")
def read_root():
    return FileResponse("static/index.html")

@app.get("/search/id")
def search_by_id(id: int):
    data, time = execution_time(id_lookup, id)
    return {"product": data, "execution_time": time}

@app.get("/search/name")
def search_by_name(q: str):
    data, time = execution_time(name_search, q)
    return {"products": data, "execution_time": time}

@app.get("/search/duplicates")
def search_duplicates():
    data, time = execution_time(find_duplicates)
    return {"duplicates": data, "execution_time": time}

if __name__ == "__main__":
    uvicorn.run("app:app", host="127.0.0.1", port=8000, reload=True)