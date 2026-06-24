# Project Management Form — JsonPowerDB Micro Project

---

## Table of Contents

- [Title](#project-management-form--jsonpowerdb-micro-project)
- [Description](#description)
- [Benefits of Using JsonPowerDB](#benefits-of-using-jsonpowerdb)
- [Scope of Functionalities](#scope-of-functionalities)
- [Examples of Use](#examples-of-use)
- [Project Status](#project-status)
- [Release History](#release-history)
- [Sources](#sources)

---

## Description

**Project Management Form** is a simple web-based micro project built as part of a JsonPowerDB (JPDB) learning exercise.

The form allows users to **create** and **update** project records stored in the `PROJECT-TABLE` relation of the `COLLEGE-DB` database on JsonPowerDB.

### Input Fields

| Field           | Type | Description                         |
| --------------- | ---- | ----------------------------------- |
| Project ID      | Text | **Primary Key** — unique identifier |
| Project Name    | Text | Name of the project                 |
| Assigned To     | Text | Name of the person assigned         |
| Assignment Date | Date | Date the project was assigned       |
| Deadline        | Date | Expected completion date            |

### Tech Stack

- **Frontend:** HTML5, Bootstrap 3.4.1, jQuery 3.5.1
- **Backend/Database:** JsonPowerDB (JPDB) via REST API
- **Language:** Vanilla JavaScript

---

## Benefits of Using JsonPowerDB

JsonPowerDB is a Real-time, High Performance, Lightweight and Simple to Use, REST API based Multi-mode DBMS. Here are the key benefits that make it ideal for this project:

- **Schema-free** — No need to define a fixed schema; JSON documents are stored directly.
- **Serverless** — No server-side setup required; the database is accessible via simple REST API calls.
- **Multi-mode** — Supports Key-Value, Document, Time-Series, Relational, and GeoSpatial databases.
- **In-memory** — Extremely fast read/write operations due to in-memory processing.
- **Low Development Cost** — Single API handles multiple database operations (GET, PUT, UPDATE, DELETE).
- **Simple REST API** — Easy integration using JavaScript `fetch` or jQuery AJAX.
- **Real-time** — Data is available instantly after insertion, no replication delay.
- **Developer Friendly** — No complex ORM or query language required; plain JSON is used throughout.
- **Free Tier Available** — Login2Explore provides a free tier suitable for learning and small projects.

---

## Scope of Functionalities

1. **Page Load / Reset State**
   - All fields except Project ID are disabled.
   - Save, Update buttons are disabled.
   - Cursor automatically focuses on the Project ID field.

2. **New Record (Project ID not in DB)**
   - Enable all fields and the **Save** button.
   - User fills in details and clicks **Save**.
   - Data is stored in COLLEGE-DB → PROJECT-TABLE.
   - Form resets after successful save.

3. **Existing Record (Project ID found in DB)**
   - All fields are auto-populated from the database.
   - Project ID field is locked (disabled).
   - Only **Update** and **Reset** buttons are enabled.
   - User can modify fields and click **Update** to persist changes.

4. **Validation**
   - No empty fields are allowed before Save or Update.
   - Inline status messages guide the user.

5. **Reset**
   - Clears all fields and returns the form to its initial state.

---

## Examples of Use

### Saving a New Project

1. Open `index.html` in a browser.
2. Enter a unique Project ID, e.g., `PRJ-001`.
3. The status bar shows: _"New Project ID. Fill in the details and click Save."_
4. Fill in Project Name, Assigned To, Assignment Date, and Deadline.
5. Click **Save** — a success message appears and the form resets.

### Updating an Existing Project

1. Enter an existing Project ID, e.g., `PRJ-001`.
2. The form auto-fills with the stored data.
3. The status bar shows: _"Record found. Modify the fields and click Update."_
4. Change any field (e.g., update the Deadline).
5. Click **Update** — the record is updated in the database.

---

## Project Status

✅ **Completed** — Core CRUD functionality (Save + Update + Reset) is working with JsonPowerDB.

Potential future enhancements:

- Add a **Delete** button for removing records.
- Add a table view to list all projects.
- Add client-side date validation (deadline must be after assignment date).

---

## Release History

| Version | Date       | Description                                     |
| ------- | ---------- | ----------------------------------------------- |
| v1.0    | 2024-01-01 | Initial release — Save, Update, Reset with JPDB |

---

## Sources

- [JsonPowerDB Documentation](http://login2explore.com/jpdb/docs.html)
- [Bootstrap 3.4.1](https://getbootstrap.com/docs/3.4/)
- [jQuery 3.5.1](https://jquery.com/)
- [Login2Explore](http://login2explore.com/)
- [GitHub — Writing a Good README](https://guides.github.com/features/mastering-markdown/)
- [JsonPowerDB README Example](https://github.com/BeAgarwal/JsonPowerDB#readme)

---

## Other Information

> **Note:** This project keeps your JsonPowerDB connection token out of source control using a local `config.js` file.
>
> **Setup:**
>
> 1. Copy the example config file:
>    ```bash
>    cp config.example.js config.js
>    ```
> 2. Open `config.js` and replace the placeholder with your own token from [Login2Explore](http://login2explore.com/):
>    ```javascript
>    const connToken = "YOUR_CONNECTION_TOKEN_HERE";
>    ```
> 3. `config.js` is listed in `.gitignore`, so it will never be pushed to GitHub. Only `config.example.js` (with the placeholder) is committed.

The database and relation are automatically created in JPDB on the first successful PUT request if they do not already exist.
