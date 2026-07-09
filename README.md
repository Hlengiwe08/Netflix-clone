\# Netflix Clone



A full-stack Netflix clone built as a solo learning project — featuring a React frontend, a Node.js/Express/MongoDB backend, and a separate C#/.NET microservice for movie recommendations.



\## Features



\- User authentication (register/login) with JWT and bcrypt password hashing

\- Browse popular movies and genre-based rows, powered by \[TMDB](https://www.themoviedb.org/)

\- Autoplaying trailer preview in the hero banner, with a full trailer player

\- Search movies by title

\- Personal watchlist (add/remove), persisted per user in MongoDB

\- Genre-based movie recommendations from a separate C#/.NET microservice, based on the user's watchlist

\- Netflix-style landing page, navbar, and footer



\## Tech Stack



\*\*Frontend:\*\* React, Vite, TypeScript, Tailwind CSS, React Router



\*\*Backend:\*\* Node.js, Express, TypeScript, MongoDB (Mongoose), JWT, bcrypt



\*\*Recommendation Service:\*\* ASP.NET Core Web API (C#, .NET 9), MongoDB.Driver



\*\*External API:\*\* \[TMDB](https://www.themoviedb.org/documentation/api) for movie data and trailers



\## Project Structure

netflix-clone-solo/

├── backend/           # Node.js/Express API (auth, movies, watchlist)

├── frontend/          # React + Vite app

└── recommendations/   # ASP.NET Core recommendation microservice



\## Prerequisites



\- Node.js 18+

\- .NET 9 SDK

\- MongoDB running locally (or a connection string to a remote instance)

\- A free \[TMDB API key](https://www.themoviedb.org/settings/api)



\## Setup



\### 1. Clone the repo



```bash

git clone https://github.com/Hlengiwe08/Netflix-clone.git

cd Netflix-clone

```



\### 2. Backend



```bash

cd backend

npm install

cp .env.example .env

\# Fill in your MongoDB URI, JWT secret, and TMDB API key in .env

npm run dev

```

Runs on `http://localhost:5000`.



\### 3. Frontend



```bash

cd frontend

npm install

cp .env.example .env

\# Adjust values in .env if needed

npm run dev

```

Runs on `http://localhost:5173`.



\### 4. Recommendation Service



```bash

cd recommendations

dotnet restore

```



Create `appsettings.Development.json` in this folder with your TMDB key:

```json

{

&#x20; "TmdbSettings": {

&#x20;   "ApiKey": "your\_tmdb\_api\_key\_here"

&#x20; }

}

```



Then run:

```bash

dotnet run

```

Runs on `http://localhost:5160`.



All three services need to be running simultaneously for the full app to work.



\## Notes



This is a personal portfolio/learning project and is not affiliated with or endorsed by Netflix, Inc.





