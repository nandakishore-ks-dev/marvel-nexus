// =============================================
//  MARVEL NEXUS — BATTLE SIMULATOR
// =============================================

document.addEventListener('DOMContentLoaded', () => {

  const selectA    = document.getElementById('select-a');
  const selectB    = document.getElementById('select-b');
  const displayA   = document.getElementById('display-a');
  const displayB   = document.getElementById('display-b');
  const battleBtn  = document.getElementById('battle-btn');
  const resultEl   = document.getElementById('battle-result');
  const resultName = document.getElementById('result-name');
  const resultReason = document.getElementById('result-reason');
  const resetBtn   = document.getElementById('reset-btn');

  const battleReasons = {
    ironman: [
      "Outmaneuvered the opponent with nano-tech precision and repulsor beams.",
      "J.A.R.V.I.S. calculated 4,000 battle outcomes in 0.3 seconds. Only one had a winner.",
      "Deployed the Bleeding Edge armor and overwhelmed every defense."
    ],
    thor: [
      "Called down lightning from the heavens — the opponent never stood a chance.",
      "Stormbreaker cleaved through every defense like it wasn't there.",
      "A god doesn't yield. And Thor has never, ever stopped fighting."
    ],
    spiderman: [
      "Spider-Sense dodged every attack before it even landed.",
      "Swung into the fight at 60mph and webbed the opponent in 3 seconds flat.",
      "Smarter, faster, more adaptable. Peter Parker simply outthought them."
    ],
    blackpanther: [
      "Vibranium suit absorbed every hit and returned it tenfold.",
      "Kinetic energy overload. One touch was all it took.",
      "King of Wakanda fights not just with power — but with total precision."
    ],
    captainamerica: [
      "The shield ricocheted perfectly. The opponent saw it coming. Too slow.",
      "Steve Rogers has never stopped. Indomitable will outlasted everything.",
      "One super-soldier vs. an army. History already knows how this ends."
    ],
    doctorstrange: [
      "Trapped the opponent in a time loop. Forever.",
      "Opened a mirror dimension and folded space around the enemy.",
      "Strange saw this exact moment 14 million futures ago. He prepared."
    ]
  };

  function updateDisplay(display, heroKey) {
    if (!heroKey) {
      display.innerHTML = `<div class="slot-icon"><i class="fas fa-question"></i></div><p>Choose a Hero</p>`;
      display.classList.remove('selected');
      return;
    }
    const h = HEROES[heroKey];
    display.innerHTML = `
      <div class="hero-avatar ${h.avatarClass}" style="width:60px;height:60px;display:flex;align-items:center;justify-content:center;border-radius:50%;margin-bottom:0.5rem">
        <i class="${h.icon}" style="font-size:1.5rem;color:rgba(255,255,255,0.9)"></i>
      </div>
      <p class="slot-hero-name">${h.name}</p>
      <p style="font-family:var(--font-hud);font-size:0.6rem;letter-spacing:0.2em;color:var(--grey)">${h.alias}</p>
    `;
    display.classList.add('selected');
  }

  selectA.addEventListener('change', () => updateDisplay(displayA, selectA.value));
  selectB.addEventListener('change', () => updateDisplay(displayB, selectB.value));

  battleBtn.addEventListener('click', () => {
    const heroA = selectA.value;
    const heroB = selectB.value;

    if (!heroA || !heroB) {
      battleBtn.style.animation = 'none';
      battleBtn.textContent = '⚠ SELECT BOTH HEROES';
      setTimeout(() => { battleBtn.innerHTML = '<span>INITIATE BATTLE</span><div class="btn-shimmer"></div>'; }, 2000);
      return;
    }
    if (heroA === heroB) {
      battleBtn.innerHTML = '<span>⚠ SAME HERO!</span><div class="btn-shimmer"></div>';
      setTimeout(() => { battleBtn.innerHTML = '<span>INITIATE BATTLE</span><div class="btn-shimmer"></div>'; }, 2000);
      return;
    }

    // Calculate winner
    const powerA = HEROES[heroA].totalPower + Math.floor(Math.random() * 20);
    const powerB = HEROES[heroB].totalPower + Math.floor(Math.random() * 20);
    const winnerKey = powerA >= powerB ? heroA : heroB;
    const winner = HEROES[winnerKey];

    // Pick random reason
    const reasons = battleReasons[winnerKey];
    const reason = reasons[Math.floor(Math.random() * reasons.length)];

    // Show result
    resultName.textContent  = winner.name;
    resultName.style.color  = winner.color;
    resultName.style.textShadow = `0 0 30px ${winner.color}`;
    resultReason.textContent = reason;

    resultEl.classList.add('show');

    // Scroll to result
    setTimeout(() => {
      resultEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 200);
  });

  resetBtn.addEventListener('click', () => {
    selectA.value = '';
    selectB.value = '';
    updateDisplay(displayA, '');
    updateDisplay(displayB, '');
    resultEl.classList.remove('show');
    battleBtn.innerHTML = '<span>INITIATE BATTLE</span><div class="btn-shimmer"></div>';
  });

});