// ========================
// 3D TILT FOR PROGRAM CARDS
// ========================
const cards = document.querySelectorAll('.card');

cards.forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * 10;
    const rotateY = ((x - centerX) / centerX) * 10;

    card.style.transform = `rotateX(${-rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = 'rotateX(0deg) rotateY(0deg) scale(1)';
  });
});

// ========================
// MODAL FOR PROGRAMS / VIDEOS / GALLERY
// ========================
const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modalTitle");
const modalImg = document.getElementById("modalImg");
const modalDesc = document.getElementById("modalDesc");
const modalVideo = document.getElementById("modalVideo");
const modalClose = document.getElementById("modalClose");

document.querySelectorAll('.card, .video-card, .gallery-grid img').forEach(item => {
  item.addEventListener('click', () => {
    modal.style.display = "flex";
    const type = (item.dataset.type || "").toLowerCase();
    modalTitle.innerText = item.dataset.title || "";

    if(type === "program") {
      modalImg.src = item.dataset.img;
      modalDesc.innerText = item.dataset.desc;
      modalVideo.innerHTML = "";
    } else if(type === "video") {
      modalImg.src = "";
      modalDesc.innerText = "";
      modalVideo.innerHTML = `<iframe src="${item.dataset.video}?autoplay=1" frameborder="0" allowfullscreen></iframe>`;
    } else if(type === "gallery") {
      modalImg.src = item.dataset.img;
      modalDesc.innerText = "";
      modalVideo.innerHTML = "";
    }
  });
});

function closeModal(modalElement) {
  modalElement.style.display = "none";
  if(modalElement === modal) {
    modalImg.src = "";
    modalDesc.innerText = "";
    modalVideo.innerHTML = "";
  }
}

modalClose.addEventListener('click', () => closeModal(modal));
modal.addEventListener('click', e => { if(e.target === modal) closeModal(modal); });

// ========================
// DONATE MODAL
// ========================
const donateModal = document.getElementById("donateModal");
document.querySelectorAll('.donate-btn').forEach(btn => {
  btn.addEventListener('click', e => {
    e.preventDefault();
    donateModal.style.display = "flex";
  });
});
document.getElementById("donateClose").addEventListener('click', () => closeModal(donateModal));
donateModal.addEventListener('click', e => { if(e.target === donateModal) closeModal(donateModal); });

// ========================
// CHATBOT
// ========================
function toggleChat() {
  const chat = document.getElementById("chatWindow");
  chat.style.display = chat.style.display === "flex" ? "none" : "flex";
}

function sendMessage() {
  const input = document.getElementById("userInput");
  if(!input.value) return;

  const messages = document.getElementById("chatMessages");
  messages.innerHTML += `<div><strong>You:</strong> ${input.value}</div>`;

  const msg = input.value.toLowerCase();
  let reply = "I'm here to help! You can ask about programs, donation, or volunteering.";

  if(msg.includes("donate") || msg.includes("payment")) {
    reply = "You can donate using M-Pesa, Airtel Money, or Tigo Pesa / Bank transfer.";
  } else if(msg.includes("program")) {
    reply = "We have programs for orphans, women empowerment, elderly care, and community support.";
  } else if(msg.includes("volunteer")) {
    reply = "You can join as a volunteer by filling out our volunteer form or contacting us directly.";
  }

  messages.innerHTML += `<div><strong>Assistant:</strong> ${reply}</div>`;
  input.value = "";
  messages.scrollTop = messages.scrollHeight;
}

// ========================
// VIDEO POPUP
// ========================
const videoModal = document.getElementById("videoModal");
const videoContainer = document.getElementById("videoContainer");
const videoClose = document.getElementById("videoClose");

document.querySelectorAll(".video-card, .video-item").forEach(video => {
  video.addEventListener("click", () => {
    const link = video.dataset.video;
    videoModal.style.display = "flex";
    videoContainer.innerHTML = `<iframe width="800" height="450" src="${link}?autoplay=1" frameborder="0" allow="autoplay; encrypted-media" allowfullscreen></iframe>`;
  });
});

videoClose.addEventListener("click", () => {
  videoModal.style.display = "none";
  videoContainer.innerHTML = "";
});

videoModal.addEventListener("click", (e) => {
  if (e.target === videoModal) {
    videoModal.style.display = "none";
    videoContainer.innerHTML = "";
  }
});

// ========================
// CLOSE MODALS WITH ESC
// ========================
document.addEventListener('keydown', e => {
  if(e.key === "Escape") {
    if(modal.style.display === "flex") closeModal(modal);
    if(donateModal.style.display === "flex") closeModal(donateModal);
    if(videoModal.style.display === "flex") { videoModal.style.display = "none"; videoContainer.innerHTML = ""; }
  }
});