document.addEventListener("DOMContentLoaded", () => {

  const icones = document.querySelector(".icones");
  const nav = document.querySelector(".links");

  
  icones.innerHTML = `
    <a href="#" aria-label="X/Twitter" style="width:38px; height:38px; font-size:18px; border-radius:8px; border:1.5px solid #5b7fe0; display:flex; align-items:center; justify-content:center; color:#5b7fe0; background:#f5f0e8; text-decoration:none;">
      <i class="bi-twitter-x"></i>
    </a>
    <a href="#" aria-label="Instagram" style="width:38px; height:38px; font-size:18px; border-radius:8px; border:1.5px solid #5b7fe0; display:flex; align-items:center; justify-content:center; color:#5b7fe0; background:#f5f0e8; text-decoration:none;">
      <i class="bi-instagram"></i>
    </a>
    <a href="#" aria-label="YouTube" style="width:38px; height:38px; font-size:18px; border-radius:8px; border:1.5px solid #5b7fe0; display:flex; align-items:center; justify-content:center; color:#5b7fe0; background:#f5f0e8; text-decoration:none;">
      <i class="bi-youtube"></i>
    </a>
    <a href="#" aria-label="LinkedIn" style="width:38px; height:38px; font-size:18px; border-radius:8px; border:1.5px solid #5b7fe0; display:flex; align-items:center; justify-content:center; color:#5b7fe0; background:#f5f0e8; text-decoration:none;">
      <i class="bi-linkedin"></i>
    </a>
  `;

 
  nav.innerHTML = `
    <div style="display:flex; flex-direction:column; gap:4px;">
      <a href="#" style="font-size:13px; color:#3a56c5; font-weight:500; text-decoration:none;">Use cases</a>
      <span style="font-size:12px; color:#8a7f6a;">UI design</span>
    </div>
    <div style="display:flex; flex-direction:column; gap:4px;">
      <a href="#" style="font-size:13px; color:#3a56c5; font-weight:500; text-decoration:none;">Explore</a>
      <span style="font-size:12px; color:#8a7f6a;">Design</span>
    </div>
    <div style="display:flex; flex-direction:column; gap:4px;">
      <a href="#" style="font-size:13px; color:#3a56c5; font-weight:500; text-decoration:none;">Resources</a>
      <span style="font-size:12px; color:#8a7f6a;">Blog</span>
    </div>
  `;

});

