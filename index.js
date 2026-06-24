// connToken, dbName, relName are now defined in config.js (loaded before this file)

let recNo = "";

function disableAllFields() {
  $("#projectName").prop("disabled", true);
  $("#assignedTo").prop("disabled", true);
  $("#assignmentDate").prop("disabled", true);
  $("#deadline").prop("disabled", true);

  $("#saveBtn").prop("disabled", true);
  $("#updateBtn").prop("disabled", true);
  $("#resetBtn").prop("disabled", true);
}

function enableFields() {
  $("#projectName").prop("disabled", false);
  $("#assignedTo").prop("disabled", false);
  $("#assignmentDate").prop("disabled", false);
  $("#deadline").prop("disabled", false);
}

function resetForm() {
  $("#projectId").val("");
  $("#projectName").val("");
  $("#assignedTo").val("");
  $("#assignmentDate").val("");
  $("#deadline").val("");

  $("#projectId").prop("disabled", false);

  disableAllFields();

  $("#projectId").focus();

  recNo = "";
}

function validateData() {
  if ($("#projectId").val() === "") {
    alert("Project ID is required");
    return false;
  }
  if ($("#projectName").val() === "") {
    alert("Project Name is required");
    return false;
  }
  if ($("#assignedTo").val() === "") {
    alert("Assigned To is required");
    return false;
  }
  if ($("#assignmentDate").val() === "") {
    alert("Assignment Date is required");
    return false;
  }
  if ($("#deadline").val() === "") {
    alert("Deadline is required");
    return false;
  }
  return true;
}

function getFormData() {
  let jsonObj = {
    id: $("#projectId").val(),
    projectName: $("#projectName").val(),
    assignedTo: $("#assignedTo").val(),
    assignmentDate: $("#assignmentDate").val(),
    deadline: $("#deadline").val(),
  };
  return JSON.stringify(jsonObj);
}

function getProject() {
  let projectId = $("#projectId").val();

  if (projectId === "") {
    return;
  }

  let jsonObj = { id: projectId };

  let getReq = createGET_BY_KEYRequest(
    connToken,
    dbName,
    relName,
    JSON.stringify(jsonObj),
  );

  jQuery.ajaxSetup({ async: false });

  let result = executeCommandAtGivenBaseUrl(
    getReq,
    "http://api.login2explore.com:5577",
    "/api/irl",
  );

  jQuery.ajaxSetup({ async: true });

  if (result.status === 400) {
    enableFields();

    $("#saveBtn").prop("disabled", false);
    $("#resetBtn").prop("disabled", false);

    $("#projectName").focus();
  } else {
    let data = JSON.parse(result.data).record;
    recNo = JSON.parse(result.data).rec_no;

    $("#projectName").val(data.projectName);
    $("#assignedTo").val(data.assignedTo);
    $("#assignmentDate").val(data.assignmentDate);
    $("#deadline").val(data.deadline);

    enableFields();

    $("#projectId").prop("disabled", true);

    $("#updateBtn").prop("disabled", false);
    $("#resetBtn").prop("disabled", false);

    $("#projectName").focus();
  }
}

function saveData() {
  if (!validateData()) return;

  let putReq = createPUTRequest(connToken, getFormData(), dbName, relName);

  jQuery.ajaxSetup({ async: false });

  executeCommandAtGivenBaseUrl(
    putReq,
    "http://api.login2explore.com:5577",
    "/api/iml",
  );

  jQuery.ajaxSetup({ async: true });

  alert("Data Saved");

  resetForm();
}

function updateData() {
  if (!validateData()) return;

  let updateReq = createUPDATERecordRequest(
    connToken,
    getFormData(),
    dbName,
    relName,
    recNo,
  );

  jQuery.ajaxSetup({ async: false });

  executeCommandAtGivenBaseUrl(
    updateReq,
    "http://api.login2explore.com:5577",
    "/api/iml",
  );

  jQuery.ajaxSetup({ async: true });

  alert("Data Updated");

  resetForm();
}

$(document).ready(function () {
  resetForm();
});
