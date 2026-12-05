
// Time 
var today = new Date();

var formattedTime = today.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

const timeNowDiv = document.getElementById("timeNow")

timeNowDiv.innerHTML = formattedTime

// Visitor Counter
// Every page load adds 1 to a shared counter (Abacus counter API).
// The key is new as of 2026-12-05, so the count starts from 0.
const VISITOR_COUNTER_URL = "https://abacus.jasoncameron.dev/hit/pf-site-7q4x/visits-20261205";

const visitorCountReady = fetch(VISITOR_COUNTER_URL)
    .then(res => res.ok ? res.json() : Promise.reject(res.status))
    .then(data => {
        document.getElementById("visitorCount").textContent = Number(data.value).toLocaleString();
        return data.value;
    })
    .catch(() => {
        document.getElementById("visitorCount").textContent = "—";
        return null;
    });

// Visit Email Notification
// Emails the site owner through FormSubmit when someone visits.
// Sent once per browser tab session, so refreshes don't send repeat emails.
// FormSubmit sends an activation link to this address the first time; nothing is delivered until it's clicked.
const VISIT_NOTIFY_URL = "https://formsubmit.co/ajax/jericho.santoniax@gmail.com";

function sendVisitEmail(visitNumber) {
    if (sessionStorage.getItem("visitEmailSent")) return;
    sessionStorage.setItem("visitEmailSent", "1");

    const now = new Date();
    fetch(VISIT_NOTIFY_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({
            _subject: "New portfolio visit" + (visitNumber ? " (#" + visitNumber + ")" : ""),
            _template: "table",
            "Visit number": visitNumber ?? "unknown",
            "Time (Philippines)": now.toLocaleString("en-PH", { timeZone: "Asia/Manila" }),
            "Visitor time zone": Intl.DateTimeFormat().resolvedOptions().timeZone,
            "Page": location.href,
            "Came from": document.referrer || "Direct visit",
            "Browser": navigator.userAgent,
            "Language": navigator.language,
            "Screen": screen.width + "x" + screen.height
        })
    }).catch(() => sessionStorage.removeItem("visitEmailSent"));
}

visitorCountReady.then(sendVisitEmail);

// Popup Form



function toggleForm() {
    var visibleDiv = document.getElementById("popupForm")
    var overlayDiv = document.getElementById("overlay")

    visibleDiv.classList.toggle('hidden');
    overlayDiv.classList.toggle('hidden');
    
}

function scrollToAbout() {
    var targetSection = document.getElementById('aboutSection');

    targetSection.scrollIntoView({ behavior: 'smooth' });
}

function scrollToHome() {
    var targetSection = document.getElementById('homeSection');

    targetSection.scrollIntoView({ behavior: 'smooth' });
}

function scrollToTool() {
    var targetSection = document.getElementById('toolSection');

    targetSection.scrollIntoView({ behavior: 'smooth' });
}

function scrollToWork() {
    var targetSection = document.getElementById('workSection');

    targetSection.scrollIntoView({ behavior: 'smooth' });
}

function scrollToWebDev() {
    var targetSection = document.getElementById('webDevSection');

    targetSection.scrollIntoView({ behavior: 'smooth' });
}

function scrollToUIUX() {
    var targetSection = document.getElementById('UiUxSection');

    targetSection.scrollIntoView({ behavior: 'smooth' });
}

function scrollToAppDev() {
    var targetSection = document.getElementById('appDevSection');

    targetSection.scrollIntoView({ behavior: 'smooth' });
}

function showImage(element) {
    var modal = document.getElementById('imageModal');
    var fullImage = document.getElementById('fullImage');
    var previewImage = element.querySelector('img');
  
    modal.style.display = 'block';
    fullImage.src = previewImage.src;


  }
  
  function hideImage() {
    document.getElementById('imageModal').style.display = 'none';
  }


//Hamburger Menu
const hamMenu = document.querySelector(".ham-menu");
const toggleBtn = document.querySelectorAll(".toggle-btn")

const offScreenMenu = document.querySelector(".homeSectionHeader");

hamMenu.addEventListener("click", () => {
  hamMenu.classList.toggle("active");
  offScreenMenu.classList.toggle("active");
});

toggleBtn.forEach(btn => {
    btn.addEventListener("click", () => {
      hamMenu.classList.toggle("active");
      offScreenMenu.classList.toggle("active");
    });
  });