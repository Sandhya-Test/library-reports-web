# Dependencies

## Internal Dependencies
```mermaid
flowchart LR
  routers --> services --> repositories --> models
  routers --> core
```

## External Dependencies
- fastapi, uvicorn, sqlalchemy, psycopg2-binary, pydantic, pydantic-settings, pyjwt, bcrypt (runtime); pytest, pytest-cov, httpx (test). Licenses: permissive (MIT/BSD/Apache).
