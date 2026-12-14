const FOLDER_ID = "1vZ9mjxRs751xzAKSPHpPODeJqKY7tO4D";
const DB_FILE_NAME = "_DATABASE_TUGAS_DKV.json";

function getOrCreateSubfolder(parent, name) {
  const iter = parent.getFoldersByName(name);
  return iter.hasNext() ? iter.next() : parent.createFolder(name);
}

function getOrCreateDbFile(parent) {
  const iter = parent.getFilesByName(DB_FILE_NAME);
  return iter.hasNext() ? iter.next() : parent.createFile(DB_FILE_NAME, "[]", MimeType.PLAIN_TEXT);
}

function readDb(parent) {
  try { return JSON.parse(getOrCreateDbFile(parent).getBlob().getDataAsString("UTF-8") || "[]"); }
  catch (e) { return []; }
}

function doGet() {
  const folder = DriveApp.getFolderById(FOLDER_ID);
  return ContentService.createTextOutput(JSON.stringify({ status: "ok", submissions: readDb(folder) }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  const data = JSON.parse(e.postData.contents || "{}");
  const mainFolder = DriveApp.getFolderById(FOLDER_ID);
  if (data.action === "delete" && data.submissionId) {
    const list = readDb(mainFolder).filter(r => r.id !== data.submissionId);
    getOrCreateDbFile(mainFolder).setContent(JSON.stringify(list, null, 2));
    return ContentService.createTextOutput(JSON.stringify({ status: "ok" })).setMimeType(ContentService.MimeType.JSON);
  }
  let fileUrl = data.externalUrl || "", previewUrl = data.externalUrl || "", driveFileId = "";
  let savedName = data.fileName || "Tugas.mp4";
  if (data.method === "file" && data.fileBase64) {
    const sub = getOrCreateSubfolder(mainFolder, data.className || "Kelas XI - 1");
    savedName = (data.className || "DKV").replace(/\\s+/g, "_") + "_" + (data.groupNum || "Tim").replace(/\\s+/g, "_") + "_" + savedName;
    const blob = Utilities.newBlob(Utilities.base64Decode(data.fileBase64), data.mimeType || "video/mp4", savedName);
    const f = sub.createFile(blob);
    try { f.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW); } catch (err) {}
    driveFileId = f.getId();
    fileUrl = "https://drive.google.com/file/d/" + driveFileId + "/view?usp=sharing";
    previewUrl = "https://drive.google.com/file/d/" + driveFileId + "/preview";
  }
  const now = new Date();
  const rec = {
    id: "sub_" + now.getTime(),
    createdAt: now.toISOString(),
    createdAtLabel: Utilities.formatDate(now, "Asia/Jakarta", "dd MMM yyyy, HH:mm") + " WIB",
    className: data.className || "Kelas XI - 1",
    taskId: data.taskId || "s2-01",
    taskTitle: data.taskTitle || "Tugas Praktikum",
    groupNum: data.groupNum || "Kelompok",
    repName: data.repName || "Siswa",
    members: data.members || "-",
    method: data.method || "file",
    fileName: savedName,
    fileSizeLabel: data.fileSizeLabel || "",
    mimeType: data.mimeType || "video/mp4",
    driveFileId: driveFileId,
    fileUrl: fileUrl,
    previewUrl: previewUrl
  };
  const list = readDb(mainFolder);
  list.unshift(rec);
  getOrCreateDbFile(mainFolder).setContent(JSON.stringify(list, null, 2));
  return ContentService.createTextOutput(JSON.stringify({ status: "ok", record: rec })).setMimeType(ContentService.MimeType.JSON);
}
