/* ══ PAGE ROUTER ══ */
function showPage(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-link').forEach(n => n.classList.remove('active'));
  document.getElementById('page-' + id).classList.add('active');
  const nl = document.getElementById('nav-' + id);
  if (nl) nl.classList.add('active');
  window.scrollTo({top:0, behavior:'smooth'});
}

/* ══ LOAN PREDICTION (demo) ══ */
document.getElementById('loanForm').addEventListener('submit', async function(e) {
  e.preventDefault();
  const btn = document.getElementById('loanSubmit');
  btn.classList.add('loading'); btn.disabled = true;

  await new Promise(r => setTimeout(r, 1600));

  const age     = +this.querySelector('[name=person_age]').value;
  const income  = +this.querySelector('[name=person_income]').value;
  const emp     = +this.querySelector('[name=person_emp_exp]').value;
  const home    = +this.querySelector('[name=person_home_ownership]').value;
  const lamt    = +this.querySelector('[name=loan_amnt]').value;
  const intent  = +this.querySelector('[name=loan_intent]').value;
  const rate    = +this.querySelector('[name=loan_int_rate]').value;
  const lpct    = +this.querySelector('[name=loan_percent_income]').value;
  const cred    = +this.querySelector('[name=credit_score]').value;
  const chist   = +this.querySelector('[name=cb_person_cred_hist_length]').value;
  const def     = +this.querySelector('[name=previous_loan_defaults_on_file]:checked').value;

  // Demo scoring
  let score = 50;
  if (cred >= 750) score += 25; else if (cred >= 650) score += 10; else score -= 20;
  if (lpct <= 0.3) score += 15; else if (lpct <= 0.5) score += 5; else score -= 15;
  if (def === 1) score -= 30;
  if (emp >= 3) score += 10; else score -= 5;
  if (income >= 500000) score += 10; else if (income >= 250000) score += 5;
  if (home === 1) score += 8; else if (home === 0) score += 4;
  if (rate > 18) score -= 8;

  const approved = score >= 55;

  btn.classList.remove('loading'); btn.disabled = false;

  const box    = document.getElementById('loanResult');
  const status = document.getElementById('resStatus');
  const msg    = document.getElementById('resMsg');
  const pills  = document.getElementById('resPills');

  box.className = 'result-box visible ' + (approved ? 'approved' : 'rejected');
  status.className = 'result-status ' + (approved ? 'approved' : 'rejected');
  status.textContent = approved ? '✓ Loan Likely Approved' : '✗ Loan Likely Rejected';

  if (approved) {
    msg.textContent = 'Based on your profile, our model predicts a high probability of loan approval. Your credit score, income level, and debt ratio are within acceptable thresholds.';
  } else {
    let reasons = [];
    if (cred < 650) reasons.push('low credit score (' + cred + ')');
    if (lpct > 0.5) reasons.push('high loan-to-income ratio (' + (lpct*100).toFixed(0) + '%)');
    if (def === 1) reasons.push('previous defaults on record');
    if (emp < 2)   reasons.push('limited employment history');
    msg.textContent = 'Rejection likely due to: ' + (reasons.length ? reasons.join(', ') + '.' : 'overall risk profile.') + ' Consider improving these factors before reapplying.';
  }

  const meta = [
    'Credit: ' + cred,
    'Income: ₹' + income.toLocaleString('en-IN'),
    'Loan: ₹' + lamt.toLocaleString('en-IN'),
    'Rate: ' + rate + '%',
    'Exp: ' + emp + 'yrs',
    def === 0 ? 'No Defaults' : 'Has Defaults',
  ];
  pills.innerHTML = meta.map(m => `<span class="rpill">${m}</span>`).join('');
  box.scrollIntoView({behavior:'smooth', block:'nearest'});
});

/* ══ SUBJECT PILLS ══ */
function selSubject(el) {
  document.querySelectorAll('.spill').forEach(s => s.classList.remove('sel'));
  el.classList.add('sel');
}

/* ══ CONTACT SEND ══ */
function sendContact() {
  const name  = document.getElementById('cfName').value.trim();
  const email = document.getElementById('cfEmail').value.trim();
  const msg   = document.getElementById('cfMsg').value.trim();
  if (!name || !email || !msg) {
    showToast('⚠️ Please fill in Name, Email and Message.', false); return;
  }
  // In real app: POST to backend
  showToast('✓ Message sent! We\'ll reply to ' + email + ' within 24h.');
  document.getElementById('cfName').value = '';
  document.getElementById('cfLname').value = '';
  document.getElementById('cfEmail').value = '';
  document.getElementById('cfPhone').value = '';
  document.getElementById('cfMsg').value = '';
}

function showToast(text, ok = true) {
  const t = document.getElementById('toast');
  const d = t.querySelector('.toast-dot');
  document.getElementById('toastMsg').textContent = text;
  d.style.background = ok ? 'var(--green)' : 'var(--amber)';
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3500);
}

/* ══ Number format helpers ══ */
document.querySelectorAll('input[type=number]').forEach(el => {
  el.addEventListener('input', () => el.closest('.field')?.classList.remove('error'));
});
