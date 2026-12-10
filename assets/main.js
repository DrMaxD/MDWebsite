// Terminal: canned commands, no network calls.
(function () {
  const form = document.getElementById("term-form");
  const out = document.getElementById("term-out");
  const input = document.getElementById("term-cmd");
  if (!form || !out || !input) return;

  const commands = {
    help: "commands: whoami, ls projects, ls labs, cat skills, contact, resume, clear",
    whoami: "max debin — security student, sysadmin intern @ rtx bbn, club president",
    "ls projects": "vprss/  attack-detection-lab/  k-swiss-pitch/",
    "ls labs": "01-test-lab  02-traffic-analysis  03-recon-vuln\n04-osint  05-malware-triage  06-detection-ir",
    "cat skills": "splunk-es  spl  active-directory  m365  azure  pfsense\npowershell  python  postgresql  bash  mdt/wds  cisco-cli",
    contact: "max.debin21@gmail.com · linkedin.com/in/max-debin",
    resume: "opening resume…",
    sudo: "nice try.",
  };

  const history = [];
  let pos = 0;

  function print(text, cls) {
    const p = document.createElement("p");
    if (cls) p.className = cls;
    p.textContent = text;
    out.appendChild(p);
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const cmd = input.value.trim().toLowerCase();
    input.value = "";
    if (!cmd) return;
    history.push(cmd);
    pos = history.length;

    const line = document.createElement("p");
    line.innerHTML = '<span class="prompt">$</span>';
    line.append(cmd);
    out.appendChild(line);

    if (cmd === "clear") {
      out.innerHTML = "";
    } else if (cmd in commands || cmd.startsWith("sudo")) {
      print(commands[cmd] || commands.sudo);
      if (cmd === "resume") document.querySelector(".hero .btn-primary")?.click();
    } else {
      print(`command not found: ${cmd} — try "help"`, "err");
    }
    out.scrollTop = out.scrollHeight;
  });

  input.addEventListener("keydown", (e) => {
    if (e.key === "ArrowUp" && pos > 0) {
      input.value = history[--pos];
      e.preventDefault();
    } else if (e.key === "ArrowDown") {
      pos = Math.min(pos + 1, history.length);
      input.value = history[pos] || "";
      e.preventDefault();
    }
  });
})();

// Contact form: submit in place; without JS, Formspree's own page handles it.
(function () {
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");
  if (!form || !status) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const button = form.querySelector("button");
    button.disabled = true;
    status.textContent = "Sending…";
    try {
      const res = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error(res.status);
      form.reset();
      status.textContent = "Thanks — I'll get back to you soon.";
    } catch (err) {
      status.textContent = "Something went wrong. Please email me directly.";
    } finally {
      button.disabled = false;
    }
  });
})();
