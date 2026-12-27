var MAIL = 'info@riskpathwayconsult.com';
// Menu
var mb = document.getElementById('menu'), nl = document.getElementById('navlist');
mb.onclick = function () { var o = nl.classList.toggle('open'); mb.setAttribute('aria-expanded', o) };
nl.addEventListener('click', function (e) { if (e.target.tagName === 'A') { nl.classList.remove('open'); mb.setAttribute('aria-expanded', false) } });

// Risk matrix
var G = document.getElementById('mgrid'), R = document.getElementById('mres');
var LI = ['Rare', 'Unlikely', 'Possible', 'Likely', 'Almost certain'], IM = ['Minor', 'Moderate', 'Serious', 'Major', 'Severe'];
function rate(s) { return s <= 4 ? ['Low', 'var(--low)', 'Accept and monitor. Review at your next scheduled check.'] : s <= 9 ? ['Medium', 'var(--med)', 'Treat with simple controls and assign an owner.'] : s <= 15 ? ['High', 'var(--high)', 'Prioritise. Agree a treatment plan with dates and report to management.'] : ['Critical', 'var(--crit)', 'Act now. Escalate to leadership and put interim controls in place today.'] }
G.appendChild(Object.assign(document.createElement('div'), { className: 'axis' }));
for (var i = 1; i <= 5; i++) { var h = document.createElement('div'); h.className = 'axis'; h.textContent = i; G.appendChild(h) }
for (var l = 5; l >= 1; l--) {
    var a = document.createElement('div'); a.className = 'axis'; a.textContent = l; G.appendChild(a);
    for (var m = 1; m <= 5; m++) {
        (function (l, m) {
            var s = l * m, r = rate(s), b = document.createElement('button'); b.textContent = s; b.style.background = r[1]; b.setAttribute('aria-pressed', 'false'); b.setAttribute('aria-label', 'Likelihood ' + LI[l - 1] + ', impact ' + IM[m - 1] + ', score ' + s + ', ' + r[0]);
            b.onclick = function () {
                G.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', 'false') }); b.setAttribute('aria-pressed', 'true');
                R.style.borderColor = r[1]; R.innerHTML = '<b>' + r[0] + ' risk (score ' + s + ')</b><br><span style="color:var(--mute)">' + LI[l - 1] + ' likelihood, ' + IM[m - 1] + ' impact. ' + r[2] + '</span>'
            }; G.appendChild(b)
        })(l, m)
    }
}

// Sectors
var S = { 'Businesses': 'Practical risk systems, stronger internal capability and better decision-making structures for business owners and companies.', 'Institutions': 'Governance, compliance and operational resilience support for institutions protecting their reputation, finances and long-term sustainability.', 'Development organisations': 'Risk frameworks and training that help development organisations protect operations and sustain their impact.' };
var T = document.getElementById('tabs'), B = document.getElementById('sectorbody');
function show(k) { T.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-selected', x.textContent === k) }); B.innerHTML = '<h3>' + k + '</h3><p style="margin:0;color:var(--mute)">' + S[k] + '</p>' }
Object.keys(S).forEach(function (k) { var b = document.createElement('button'); b.textContent = k; b.setAttribute('role', 'tab'); b.onclick = function () { show(k) }; T.appendChild(b) });
show('Businesses');

// Risk assessment calculator
(function () {
    var OPT = ['Fully', 'Mostly', 'Partly', 'Not at all'];
    var AS = {
        enterprise: {
            name: 'Enterprise risk assessment', th: ['Governance', 'Finance and fraud', 'Operations', 'Compliance and people'], q: [
                [0, 'We keep a written risk register that is reviewed regularly.'],
                [0, 'Senior leaders or the board receive regular risk reports.'],
                [1, 'We have clear financial controls, such as approval limits and separated duties.'],
                [1, 'We have a process to report and investigate fraud or misconduct.'],
                [2, 'We have a business continuity plan that has been tested.'],
                [2, 'Our critical data and systems are backed up and protected.'],
                [3, 'We monitor our legal and regulatory obligations.'],
                [3, 'Staff have had risk or compliance training in the last year.']]
        },
        personal: {
            name: 'Personal risk assessment', th: ['Money', 'Health', 'Digital and documents', 'Protection and planning'], q: [
                [0, 'I have savings that could cover at least three months of expenses.'],
                [0, 'I have a fallback if my main income stops.'],
                [1, 'I have health cover or can afford unexpected medical costs.'],
                [1, 'I have regular health check-ups.'],
                [2, 'I use strong, unique passwords and two-step verification on key accounts.'],
                [2, 'I keep copies of important documents and data backed up.'],
                [3, 'I have insurance or a plan for my dependants if something happens to me.'],
                [3, 'I keep my debts at a level I can comfortably repay.']]
        }
    };
    var cur = 'enterprise', ans = { enterprise: [], personal: [] };
    var tabs = document.getElementById('ctabs'), body = document.getElementById('cbody');
    function lvl(p) { return p <= 25 ? ['Low', 'var(--low)', 'Your basics look solid. Keep them current with regular reviews.'] : p <= 50 ? ['Moderate', 'var(--med)', 'You have a base to build on. Close the gaps listed below.'] : p <= 75 ? ['High', 'var(--high)', 'There are several important gaps. Tackle the areas below and give each an owner.'] : ['Very high', 'var(--crit)', 'Your exposure is significant. Act on the areas below now and consider expert support.'] }
    function tabsDraw() { tabs.innerHTML = ''; Object.keys(AS).forEach(function (k) { var b = document.createElement('button'); b.textContent = AS[k].name; b.setAttribute('role', 'tab'); b.setAttribute('aria-selected', k === cur); b.onclick = function () { cur = k; tabsDraw(); draw() }; tabs.appendChild(b) }) }
    function draw() {
        var a = AS[cur], s = '<div class="two"><div>';
        a.q.forEach(function (q, i) { s += '<div class="qa"><small>' + a.th[q[0]] + '</small><p>' + q[1] + '</p><div class="opts" role="radiogroup" aria-label="Question ' + (i + 1) + '">' + OPT.map(function (o, k) { return '<label><input type="radio" name="q' + i + '" value="' + k + '"' + (ans[cur][i] === k ? ' checked' : '') + '><span>' + o + '</span></label>' }).join('') + '</div></div>' });
        s += '<button class="btn" id="cgo" type="button" style="margin-top:22px">Calculate my risk score &rsaquo;</button></div><div class="rcard" id="cres" aria-live="polite"><p class="sans" style="color:var(--mute);margin:0">Your score and risk percentage will appear here. 0% is the lowest risk and 100% the highest.</p></div></div>';
        body.innerHTML = s
    }
    body.addEventListener('change', function (e) { var t = e.target; if (t.type === 'radio') ans[cur][+t.name.slice(1)] = +t.value });
    body.addEventListener('click', function (e) {
        var t = e.target, res = document.getElementById('cres');
        if (t.id === 'creset') { ans[cur] = []; draw(); return }
        if (t.id !== 'cgo') return;
        var a = AS[cur], n = a.q.length, m = ans[cur], done = m.filter(function (x) { return x !== undefined }).length;
        if (done < n) { res.innerHTML = '<p style="margin:0"><b>Answer all ' + n + ' questions</b> to see your score. ' + (n - done) + ' left.</p>'; return }
        var t0 = 0, th = a.th.map(function () { return [0, 0] });
        a.q.forEach(function (q, i) { t0 += m[i]; th[q[0]][0] += m[i]; th[q[0]][1] += 6 });
        var p = Math.round(t0 / (n * 3) * 100), L = lvl(p);
        var gaps = a.q.map(function (q, i) { return [m[i], q[1]] }).filter(function (x) { return x[0] >= 2 }).sort(function (x, y) { return y[0] - x[0] }).slice(0, 3);
        res.innerHTML = '<div class="big" style="color:' + L[1] + '">' + p + '%</div><p class="sans" style="margin:6px 0 0"><b>' + L[0] + ' risk</b> &middot; Score ' + t0 + ' of ' + n * 3 + '</p>'
            + '<div class="gauge"><i style="left:' + p + '%"></i></div><div class="glab"><span>Low</span><span>Moderate</span><span>High</span><span>Very high</span></div>'
            + '<h3 style="margin:24px 0 8px;font-size:1rem">By area</h3>' + th.map(function (x, i) { var tp = Math.round(x[0] / x[1] * 100); return '<div class="tr"><span>' + a.th[i] + '</span><b>' + tp + '%</b><div class="mb"><i style="width:' + tp + '%;background:' + lvl(tp)[1] + '"></i></div></div>' }).join('')
            + '<p style="margin:20px 0 8px">' + L[2] + '</p>' + (gaps.length ? '<h3 style="margin:16px 0 6px;font-size:1rem">Start with</h3><ul style="margin:0 0 6px;padding-left:20px">' + gaps.map(function (g) { return '<li>' + g[1] + '</li>' }).join('') + '</ul>' : '')
            + '<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:18px"><a class="btn" href="#contact">Talk to our team &rsaquo;</a><button class="btn alt" id="creset" type="button">Start again</button></div>'
    });
    tabsDraw(); draw();
})();

// Contact form: opens the visitor's email app with the enquiry filled in
document.getElementById('cf').onsubmit = function (e) {
    e.preventDefault();
    var n = fn.value.trim(), m = fe.value.trim(), t = fm.value.trim(), ok = true;
    e1.textContent = n ? '' : 'Enter your name.'; e2.textContent = /^\S+@\S+\.\S+$/.test(m) ? '' : 'Enter a valid email address.'; e3.textContent = t ? '' : 'Tell us how we can help.';
    if (!n || !/^\S+@\S+\.\S+$/.test(m) || !t) return;
    var body = 'Name: ' + n + '\nEmail: ' + m + '\nService: ' + fs.value + '\n\n' + t;
    if (!MAIL) { fmsg.textContent = 'Thank you. The enquiry form will start sending once the contact email is connected.'; return } location.href = 'mailto:' + MAIL + '?subject=' + encodeURIComponent('Enquiry: ' + fs.value) + '&body=' + encodeURIComponent(body);
    fmsg.textContent = 'Your email app should open with the enquiry ready to send.'
};
