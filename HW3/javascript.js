/*
Name: Arseniy Ohorilko
Date Created: 6/8/2026
Description: This is the javascript file used for the multiplication table. This file handles user input, error handling,
and the generation of the table.

HW3: Javascript
Contact: arseniy_ohorilko@student.uml.edu
*/

// constants

// input range
const RANGE_MIN = -50;
const RANGE_MAX = 50;

const MAX_CELLS = 10201; // maximum number of cells (101 x 101)

// functions 

/*
generateTable() function reads inputs, checks them for validation, and displays either an error box with invalid input 
or displays table on valid input.
*/
function generateTable() {
    clearErrors();
    clearInputHighlights();

    // read values
    const rawColMin = document.getElementById("col-min").value.trim();
    const rawColMax = document.getElementById("col-max").value.trim();
    const rawRowMin = document.getElementById("row-min").value.trim();
    const rawRowMax = document.getElementById("row-max").value.trim();

    // validation
    const { errors, colMin, colMax, rowMin, rowMax } =
        validateInputs(rawColMin, rawColMax, rawRowMin, rawRowMax);

    if (errors.length > 0) {
        showErrors(errors);
        return;   // stop here; do not generate a table
    }

    // create the table
    buildTable(colMin, colMax, rowMin, rowMax);
}

// validation

/*
checks for empty fields, integer input, if input is within specified range of -50 to 50, the row/column max is greater 
than the entered minimum value, and that no more than the maximum allowed cells are generated
*/
function validateInputs(rawColMin, rawColMax, rawRowMin, rawRowMax) {
    const errors = [];
    let colMin, colMax, rowMin, rowMax;

    // parser helper function
    function parseField(raw, label, inputId) {
        if (raw === "") {
            errors.push(`"${label}" is required.`);
            markInputError(inputId);
            return NaN;
        }
        // reject non-integer input
        if (!/^-?\d+$/.test(raw)) {
            errors.push(`"${label}" must be a whole number (no decimals or text).`);
            markInputError(inputId);
            return NaN;
        }
        const val = parseInt(raw, 10);
        if (val < RANGE_MIN || val > RANGE_MAX) {
            errors.push(
                `"${label}" must be between ${RANGE_MIN} and ${RANGE_MAX}. You entered ${val}.`
            );
            markInputError(inputId);
            return NaN;
        }
        return val;
    }

    colMin = parseField(rawColMin, "Minimum Column Value", "col-min");
    colMax = parseField(rawColMax, "Maximum Column Value", "col-max");
    rowMin = parseField(rawRowMin, "Minimum Row Value", "row-min");
    rowMax = parseField(rawRowMax, "Maximum Row Value", "row-max");

    // relational checks on successful parsing
    if (!isNaN(colMin) && !isNaN(colMax) && colMin > colMax) {
        errors.push("Minimum Column Value must be ≤ Maximum Column Value.");
        markInputError("col-min");
        markInputError("col-max");
    }

    if (!isNaN(rowMin) && !isNaN(rowMax) && rowMin > rowMax) {
        errors.push("Minimum Row Value must be ≤ Maximum Row Value.");
        markInputError("row-min");
        markInputError("row-max");
    }

    // check for oversized table
    if (!isNaN(colMin) && !isNaN(colMax) && !isNaN(rowMin) && !isNaN(rowMax)) {
        const cols = colMax - colMin + 1;
        const rows = rowMax - rowMin + 1;
        const total = cols * rows;
        if (total > MAX_CELLS) {
            errors.push(
                `The requested table would contain ${total.toLocaleString()} cells, which is larger than expected ` +
                `(maximum allowed: ${MAX_CELLS.toLocaleString()} cells).`
            );
        }
    }

    return { errors, colMin, colMax, rowMin, rowMax };
}

// table builder

// build the multiplication table dynamically, insert into #table-container then reveal #table-section
function buildTable(colMin, colMax, rowMin, rowMax) {
    const container = document.getElementById("table-container");
    container.innerHTML = "";   // wipe previous tables

    const table = document.createElement("table");

    const thead = document.createElement("thead");
    const headerRow = document.createElement("tr");

    // put an "x" in the top left corner to signify multiplication
    const cornerCell = document.createElement("th");
    cornerCell.textContent = "x";
    headerRow.appendChild(cornerCell);

    // One <th> per column value
    for (let col = colMin; col <= colMax; col++) {
        const th = document.createElement("th");
        th.textContent = col;
        headerRow.appendChild(th);
    }

    thead.appendChild(headerRow);
    table.appendChild(thead);

    const tbody = document.createElement("tbody");

    for (let row = rowMin; row <= rowMax; row++) {
        const tr = document.createElement("tr");

        // left column row header
        const rowHeader = document.createElement("td");
        rowHeader.textContent = row;
        tr.appendChild(rowHeader);

        // data cells
        for (let col = colMin; col <= colMax; col++) {
            const td = document.createElement("td");
            td.textContent = row * col;
            tr.appendChild(td);
        }

        tbody.appendChild(tr);
    }

    table.appendChild(tbody);
    container.appendChild(table);

    // reveal table section
    const colCount = colMax - colMin + 1;
    const rowCount = rowMax - rowMin + 1;

    document.getElementById("table-title").textContent =
        `Columns ${colMin} - ${colMax}  x  Rows ${rowMin} - ${rowMax}` +
        `  (${colCount} x ${rowCount} = ${(colCount * rowCount).toLocaleString()} cells)`;

    const tableSection = document.getElementById("table-section");
    tableSection.hidden = false;
    // scroll into the table for the user
    tableSection.scrollIntoView({ behavior: "smooth", block: "start" });
}

// error functions

// error message box at the top of the page
function showErrors(errors) {
    const box = document.getElementById("error-box");
    let html = "<strong>Please fix the following:</strong><ul>";
    errors.forEach(msg => {
        html += `<li>${msg}</li>`;
    });
    html += "</ul>";
    box.innerHTML = html;
    box.hidden = false;
    // auto up scroll to show user the errors
    box.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

// clear error box
function clearErrors() {
    const box = document.getElementById("error-box");
    box.innerHTML = "";
    box.hidden = true;
}

// add .input-error class to a form field
function markInputError(id) {
    const el = document.getElementById(id);
    if (el) el.classList.add("input-error");
}

// remove .input-error from all input fields
function clearInputHighlights() {
    ["col-min", "col-max", "row-min", "row-max"].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.classList.remove("input-error");
    });
}