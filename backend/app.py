from fastapi import FastAPI  # type: ignore[reportMissingImports]

app = FastAPI(
    title="Nepal Heritage Vault API"
)


@app.get("/")
def home():
    return {
        "message": "Welcome to Nepal Heritage Vault API"
    }