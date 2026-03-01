from langchain.tools import tool

@tool("web_search", description="Perform web search on the internet")
def search(query: str):
    return None