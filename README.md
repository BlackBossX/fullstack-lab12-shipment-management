# Lab 12: Shipment Management System

React and TypeScript frontend with Bootstrap, Axios and React Router. Spring Boot 3.5.16 REST API with Spring Data MongoDB and MongoDB Atlas.

## Configure MongoDB Atlas

Copy `.env.example` to `.env` in this project folder and set `MONGODB_URI` to your Atlas connection string. The application defaults to the dedicated database `shipdb_lab12` (set `MONGODB_DATABASE` to override it). allow this computer in Atlas Network Access, and use a database user permitted to read and write that database. URL-encode reserved characters in the password. Never commit `.env`.

## Run the backend

From the project folder:

```bash
set -a
source .env
set +a
cd shipment-api
mvn spring-boot:run
```

## Run the frontend

In a second terminal:

```bash
cd shipment-ui
npm ci
npm run dev
```

Open http://localhost:3000. The API is at http://localhost:8080/api/shipments. CORS allows only the frontend origin. An empty database is seeded with three sample shipments.

## Routes

- `/`: shipment list
- `/add-shipment`: create form
- `/update-shipment/:id`: prefilled update form
- Any other route: page not found

## API

| Operation | Method | Endpoint | Success |
| --- | --- | --- | --- |
| List | GET | /api/shipments | 200 |
| Read one | GET | /api/shipments/{id} | 200 |
| Create | POST | /api/shipments | 201 |
| Update | PUT | /api/shipments/{id} | 200 |
| Delete | DELETE | /api/shipments/{id} | 204 |

Shipment IDs are MongoDB ObjectId strings throughout the application. Invalid blank fields or statuses return HTTP 400; unknown records return HTTP 404.

Import `postman/Lab12_Shipments.postman_collection.json` into Postman and run requests in order. The create request stores the new ID for subsequent requests. Its delete request removes that test record.

## Build

```bash
cd shipment-api
mvn package
cd ../shipment-ui
npm run lint
npm run build
```

The sheet specifically requests Spring Boot 3.x; this project uses its final community 3.5 release, with compatible Tomcat 10.1.62, Jackson 2.21.7 and Log4j 2.25.5 overrides. The 23 December 2026 advisory check still flags the unsupported Spring 6.2/Boot 3.5 line (GHSA-qrf8-rpgm-gx6r, GHSA-53cv-4frm-9p27, GHSA-549f-4rpc-3rw9, GHSA-j9f9-w8pj-32f8 and GHSA-pc63-qcmh-9cmg); a supported Boot 4.x migration is needed for deployment. Reports, screenshots and local configuration are kept outside the submitted source repository.
