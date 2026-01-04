function selectCert(key) {
  localStorage.setItem("cert", key);
  window.location.href = "form.html";
}

const form = document.getElementById("certForm");

if (form) {
  let certKey;
form.addEventListener("submit", function (e) {
  e.preventDefault();
  const overlay = document.getElementById("loadingOverlay");
  overlay.style.display = "flex";

  const certKey = localStorage.getItem("cert");
  const student = document.getElementById("اسم_الطالب").value;
  const teacher = document.getElementById("اسم_المعلم").value;
  const school  = document.getElementById("اسم_المدرسة").value;
  const subject = document.getElementById("المادة").value;
  const term    = document.getElementById("الفصل_الدراسي").value;
  const principal = document.getElementById("اسم_المدير").value;
  const teacherGender = document.getElementById("issuerGender").value;
  const studentGender = document.getElementById("studentGender").value;

  if (!certKey) { alert("اختر قالب الشهادة"); overlay.style.display = "none"; return; }

  fetch("https://script.google.com/macros/s/AKfycbzLTgcrQeknK14mgRB2JC562-WaMqOoRXDxM-9MxgBKfYksnOkLZFRtvcCmAtw7QNGC/exec", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      cert: certKey,
      student: student,
      teacher: teacher,
      school: school,
      subject: subject,
      principal: principal,
      term: term,
      teacherGender: teacherGender,
      studentGender: studentGender
    })
  })
  .then(res => res.json())
  .then(data => {
      overlay.style.display = "none";
      if (data.error) throw new Error(data.message);
      document.getElementById("successModal").style.display = "flex";
      document.getElementById("pdfBtn").href = data.pdf;
      document.getElementById("driveBtn").href = data.drive;
      document.getElementById("fileName").innerText = `📄 شهادة - ${student}.pdf`;
  })
  .catch(err => {
      overlay.style.display = "none";
      alert("❌ " + err.message);
  });
});
}
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
          obs.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.25
    }
  );

  document.querySelectorAll("form, .cert-card").forEach(el => {
    observer.observe(el);
  });

  function getCertificateText(data){
  let فعل_المعلم   = data.teacherGender === "female" ? "تتقدم" : "يتقدم";
  let لقب_المعلم = data.teacherGender === "male" ? "الأستاذ" : "الأستاذة";
  let لقب_الطالب  = data.studentGender === "male" ? "للطالب" : "للطالبة";
  let ضمير_الطالب = data.studentGender === "male" ? "تفوقه" : "تفوقها";
  let أسرة_الطالب = data.studentGender === "male" ? "لأسرته" : "لأسرتها";

  return `
 ${فعل_المعلم} ${لقب_المعلم} ${data.teacherName} بمدرسة ${data.school}
بجزيل الشكر والتقدير ${لقب_الطالب} ${data.studentName}
نظير ${ضمير_الطالب} في مادة ${data.subject}
خلال الفصل الدراسي ${data.term}
والشكر موصول ${أسرة_الطالب} الكريمة على تعاونهم المستمر
`;
}
