// Builds the project list from assets/js/projects.js
function esc(t) {
  return String(t || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

PROJECTS.filter(function (p) { return !p.hidden; }).forEach(function (p) {
  var title = p.url
    ? '<a href="' + p.url + '" target="_blank">' + esc(p.name) + "</a>"
    : esc(p.name);
  var meta = " <span class=\"meta\">(" + p.year + ")" + (p.tools ? " — " + esc(p.tools) : "") + "</span>";
  var desc = p.desc ? ". " + esc(p.desc).replace(/\.$/, "") + "." : "";
  $("#projectList").append("<li>" + title + meta + desc + "</li>");
});

$("#earlyWork").html(
  EARLY_WORK.filter(function (p) { return !p.hidden; }).map(function (p) {
    return '<a href="' + p.url + '" target="_blank">' + esc(p.name) + "</a> (" + p.year + ")";
  }).join(", ") + "."
);

$("#work").click(function() {
  $(".personalBio").css("display", "none");
  $(".pastWork").css("display", "block");
  $(".contactMe").css("display", "none");
  $("#projects").css("display", "block");
  $("#oneLiner").css("display", "block");
  $("#currently").css("display", "none");
  $("#press").css("display", "block");
});

$("#contact").click(function() {
  $(".personalBio").css("display", "none");
  $(".pastWork").css("display", "none");
  $(".contactMe").css("display", "block");
  $("#projects").css("display", "none");
  $("#oneLiner").css("display", "none");
  $("#press").css("display", "none");
});

$("#backnav").click(function() {
  $(".personalBio").css("display", "block");
  $(".pastWork").css("display", "none");
  $(".contactMe").css("display", "none");
  $("#projects").css("display", "none");
  $("#oneLiner").css("display", "inline");
  $("#currently").css("display", "inline");
  $("#press").css("display", "none");
});
