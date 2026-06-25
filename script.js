const connToken = "90935118|-31949240782447982|90903682";
const dbName    = "SCHOOL-DB";
const relName   = "STUDENT-TABLE";
const jpdbBase  = "http://api.login2explore.com:5577";

let recNo = null;

const fields = [
    "#fullName",
    "#studentClass",
    "#birthDate",
    "#address",
    "#enrollmentDate"
];

function setFieldsState(state) {
    fields.forEach(id => $(id).prop("disabled", state));
}

function resetForm() {
    $("#studentForm")[0].reset();
    $("#rollNo").prop("disabled", false).focus();
    setFieldsState(true);
    $("#saveBtn").prop("disabled", true);
    $("#updateBtn").prop("disabled", true);
    recNo = null;
}

function validateForm() {
    const inputs = [
        "#rollNo",
        "#fullName",
        "#studentClass",
        "#birthDate",
        "#address",
        "#enrollmentDate"
    ];

    for (let id of inputs) {
        if ($(id).val().trim() === "") {
            alert("All fields are required!");
            $(id).focus();
            return false;
        }
    }
    return true;
}

function getStudentJson() {
    return JSON.stringify({
        "Roll-No": $("#rollNo").val().trim(),
        "Full-Name": $("#fullName").val().trim(),
        "Class": $("#studentClass").val().trim(),
        "Birth-Date": $("#birthDate").val(),
        "Address": $("#address").val().trim(),
        "Enrollment-Date": $("#enrollmentDate").val()
    });
}

function fillData(record) {
    $("#fullName").val(record["Full-Name"]);
    $("#studentClass").val(record["Class"]);
    $("#birthDate").val(record["Birth-Date"]);
    $("#address").val(record["Address"]);
    $("#enrollmentDate").val(record["Enrollment-Date"]);
}

function checkRollNo() {
    let rollNo = $("#rollNo").val().trim();
    if (rollNo === "") return;

    let req = createGET_BY_KEYRequest(
        connToken,
        dbName,
        relName,
        JSON.stringify({ "Roll-No": rollNo })
    );

    jQuery.ajaxSetup({ async: false });
    let res = executeCommandAtGivenBaseUrl(req, jpdbBase, "/api/irl");
    jQuery.ajaxSetup({ async: true });

    let data = res.data;

    if (data === "" || data === null) {
        setFieldsState(false);
        $("#saveBtn").prop("disabled", false);
        $("#updateBtn").prop("disabled", true);
        clearFormExceptRollNo();
        $("#fullName").focus();
        return;
    }

    let json = (typeof data === "string") ? JSON.parse(data) : data;

    recNo = json.rec_no;

    fillData(json.record);

    setFieldsState(false);

    $("#rollNo").prop("disabled", true);

    $("#saveBtn").prop("disabled", true);
    $("#updateBtn").prop("disabled", false);

    $("#fullName").focus();
}

function saveData() {
    if (!validateForm()) return;

    let req = createPUTRequest(connToken, getStudentJson(), dbName, relName);

    jQuery.ajaxSetup({ async: false });
    let res = executeCommandAtGivenBaseUrl(req, jpdbBase, "/api/iml");
    jQuery.ajaxSetup({ async: true });

    if (res.status === 200) {
        alert("Student Saved Successfully!");
        resetForm();
    } else {
        alert("Save Failed");
    }
}

function updateData() {
    if (!validateForm()) return;

    let req = createUPDATERecordRequest(
        connToken,
        getStudentJson(),
        dbName,
        relName,
        recNo
    );

    jQuery.ajaxSetup({ async: false });
    let res = executeCommandAtGivenBaseUrl(req, jpdbBase, "/api/iml");
    jQuery.ajaxSetup({ async: true });

    if (res.status === 200) {
        alert("Student Updated Successfully!");
        resetForm();
    } else {
        alert("Update Failed");
    }
}

function clearFormExceptRollNo() {
    $("#fullName").val("");
    $("#studentClass").val("");
    $("#birthDate").val("");
    $("#address").val("");
    $("#enrollmentDate").val("");
}

$(document).ready(function () {
    resetForm();

    $("#saveBtn").click(saveData);
    $("#updateBtn").click(updateData);
    $("#resetBtn").click(resetForm);
});