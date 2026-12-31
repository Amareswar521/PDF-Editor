
// EDIT PDF - Upload and Preview

const pdfFile = document.getElementById("pdfFile");
const fileName = document.getElementById("fileName");
const pdfPreview = document.getElementById("pdfPreview");

let previousPDFURL = null;

pdfFile.addEventListener("change", function () {
    const file = pdfFile.files[0];

    if (file) {
        if (file.type !== "application/pdf" &&
            !file.name.toLowerCase().endsWith(".pdf")) {
            fileName.textContent = "Please select a valid PDF file.";
            pdfPreview.style.display = "none";
            return;
        }

        fileName.textContent = "Selected File: " + file.name;

        if (previousPDFURL) {
            URL.revokeObjectURL(previousPDFURL);
        }

        previousPDFURL = URL.createObjectURL(file);

        pdfPreview.src = previousPDFURL;
        pdfPreview.style.display = "block";
    }
});


// MERGE PDF - Select Multiple PDF Files

const mergeFiles = document.getElementById("mergeFiles");

mergeFiles.addEventListener("change", function () {
    const files = Array.from(mergeFiles.files);

    const validFiles = files.filter(file =>
        file.type === "application/pdf" ||
        file.name.toLowerCase().endsWith(".pdf")
    );

    if (validFiles.length !== files.length) {
        alert("Please select only PDF files.");
        mergeFiles.value = "";
        return;
    }

    if (validFiles.length === 0) {
        return;
    }

    let message = "Selected PDF Files:\n";

    validFiles.forEach((file, index) => {
        message += (index + 1) + ". " + file.name + "\n";
    });

    alert(message);
});


// SPLIT PDF - Select a PDF File

const splitFile = document.getElementById("splitFile");

splitFile.addEventListener("change", function () {
    const file = splitFile.files[0];

    if (file) {
        if (file.type !== "application/pdf" &&
            !file.name.toLowerCase().endsWith(".pdf")) {
            alert("Please select a valid PDF file.");
            splitFile.value = "";
            return;
        }

        alert("Selected PDF: " + file.name);
    }
});
