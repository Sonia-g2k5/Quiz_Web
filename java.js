$(document).ready(function () {

  const allQuestions = [
    { q:"DOM stands for?", o:["Document Object Model","Data Object Model","Domain Model","None"], a:0, e:"DOM represents the structure of an HTML document." },
    { q:"CSS stands for?", o:["Cascading Style Sheets","Color Style Sheet","Creative Style","None"], a:0, e:"CSS is used to style web pages." },
    { q:"HTML is?", o:["Markup Language","Programming Language","OS","DB"], a:0, e:"HTML defines the structure of web pages." },
    { q:"JS file extension?", o:[".js",".java",".json",".txt"], a:0, e:"JavaScript files use .js extension." },
    { q:"Which tag is used for image?", o:["<img>","<image>","<pic>","<src>"], a:0, e:"<img> tag embeds images in HTML." },

    { q:"jQuery is a?", o:["Library","Language","Compiler","IDE"], a:0, e:"jQuery is a JavaScript library." },
    { q:"Bootstrap is?", o:["Framework","Language","Compiler","OS"], a:0, e:"Bootstrap is a CSS framework." },
    { q:"Which symbol is used for ID selector?", o:["#",".","@","$"], a:0, e:"ID selector uses # in CSS." },
    { q:"JavaScript runs in?", o:["Browser","RAM","CPU","Compiler"], a:0, e:"JavaScript runs inside the browser." },
    { q:"Which keyword declares a variable?", o:["let","int","define","varr"], a:0, e:"let is used to declare variables in JS." },

    { q:"Which tag creates a hyperlink?", o:["<a>","<link>","<url>","<href>"], a:0, e:"<a> tag creates links." },
    { q:"CSS file extension?", o:[".css",".cs",".style",".txt"], a:0, e:"CSS files use .css extension." },
    { q:"Which tag creates unordered list?", o:["<ul>","<ol>","<li>","<list>"], a:0, e:"<ul> creates unordered lists." },
    { q:"Which is a block element?", o:["<div>","<span>","<b>","<i>"], a:0, e:"<div> is a block-level element." },
    { q:"Which keyword stops a loop?", o:["break","stop","exit","end"], a:0, e:"break terminates loops." },

    { q:"Which tag defines table row?", o:["<tr>","<td>","<th>","<table>"], a:0, e:"<tr> defines a table row." },
    { q:"Class selector symbol?", o:[".","#","@","$"], a:0, e:"Class selector uses dot (.)." },
    { q:"JavaScript was developed by?", o:["Netscape","Google","IBM","Microsoft"], a:0, e:"JavaScript was developed by Netscape." },
    { q:"Which is not a JS datatype?", o:["float","number","string","boolean"], a:0, e:"JavaScript has no float datatype." },
    { q:"Which tag is used for input?", o:["<input>","<form>","<text>","<type>"], a:0, e:"<input> tag accepts user input." }
  ];

  let questions = allQuestions.sort(() => 0.5 - Math.random()).slice(0, 10);
  let index = 0;
  let answers = new Array(10).fill(null);

  function showPage(id) {
    $(".page").hide();
    $(id).fadeIn();
  }

  function checkAllAnswered() {
    let allAnswered = answers.every(a => a !== null);
    $("#submitBtn").prop("disabled", !allAnswered);
  }

  function updateButtons() {
    if (index === 9) {
      $("#nextBtn").hide();
      $("#submitBtn").show();
    } else {
      $("#nextBtn").show();
      $("#submitBtn").hide();
    }
  }

  function loadQuestion() {
    $("#question").text(`${index + 1}. ${questions[index].q}`);
    $("#options").empty();

    questions[index].o.forEach((opt, i) => {
      let btn = $("<button>").text(opt);
      if (answers[index] === i) btn.addClass("selected");

      btn.click(() => {
        answers[index] = i;
        loadQuestion();
        checkAllAnswered();
      });

      $("#options").append(btn);
    });

    updateButtons();
  }

  $("#startTest").click(() => {
    showPage("#quiz");
    loadQuestion();
    $("#submitBtn").hide();
  });

  $("#nextBtn").click(() => {
    if (index < 9) {
      index++;
      loadQuestion();
    }
  });

  $("#prevBtn").click(() => {
    if (index > 0) {
      index--;
      loadQuestion();
    }
  });

  $("#submitBtn").click(() => {
    if (answers.includes(null)) {
      alert("⚠️ Please answer all questions before submitting!");
      return;
    }
    showSummary();
  });

  function showSummary() {
    let score = 0;
    $("#detailSummary").empty();

    questions.forEach((q, i) => {
      let userAns = answers[i] !== null ? q.o[answers[i]] : "Not Answered";
      let correctAns = q.o[q.a];
      let isCorrect = answers[i] === q.a;

      if (isCorrect) score += 2;

      $("#detailSummary").append(`
        <div class="summary-box">
          <b>Q${i + 1}:</b> ${q.q}<br>
          <b>Your Answer:</b> ${userAns}<br>
          <b>Correct Answer:</b> ${correctAns}<br>
          <b>${isCorrect ? "✔ Correct" : "❌ Wrong"}</b><br>
          <i>${q.e}</i>
        </div>
      `);
    });

    $("#finalScore").text(`Final Score: ${score} / 20`);
    showPage("#summary");
  }

  $("#navHome").click(() => showPage("#home"));
  $("#navQuiz").click(() => showPage("#quiz"));
  $("#navResult").click(() => showPage("#summary"));
  $("#navRetake, #retakeBtn").click(() => location.reload());

  showPage("#home");
});
