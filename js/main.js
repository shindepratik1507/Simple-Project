
(() => {
  const C = LS.config, $ = id => document.getElementById(id);

  const el = (tag, text, cls) => {
    const e = document.createElement(tag);
    e.textContent = text;
    if (cls) e.className = cls;
    return e;
  };

  const type = (node, text, done) => {
    let i = 0;
    const g = window.Intl && Intl.Segmenter
      ? Array.from(new Intl.Segmenter("mr").segment(text), x => x.segment)
      : [text];

    const step = () => {
      node.textContent = g.slice(0, ++i).join("");
      if (i < g.length) LS.later(step, C.typingMs);
      else if (done) done();
    };
    step();
  };

  document.addEventListener("click", e => {
    if (e.target.closest("button:not(#sound)")) LS.play("click");
  });

  LS.enter[1] = () => {
    const lines = [
      "अज्ञात आठवणीशी जोडत आहे",
      "एका खास व्यक्तीचा शोध",
      "विश्वात शोध सुरू",
      "ओळख पटली",
      "ठिकाण सापडलं"
    ];

    $("log").textContent = "";
    $("bar").value = 0;
    $("found").hidden = $("cont").hidden = true;

    const line = i => {
      if (i === lines.length) {
        $("found").hidden = $("cont").hidden = false;
        return;
      }

      const p = el("p", "");
      $("log").append(p);
      LS.play("mystery");

      type(p, `[ ${lines[i]} ]`, () => {
        $("bar").value = i + 1;
        LS.later(() => line(i + 1), 250);
      });
    };

    line(0);
  };

  LS.enter[2] = () => {
    $("cards").textContent = "";
    $("unlock").hidden = true;

    [
      ["☾", "आठवण", "काही क्षण किती खास आहेत हे कळण्याआधीच त्यांच्या आठवणी होतात."],
      ["✿", "हसू", "एक छोटंसं हसू साधा दिवसही उजळून टाकतं."],
      ["✧", "रहस्य", "काही माणसं शब्दांत सांगता न येण्याइतकी खास असतात."]
    ].forEach(([icon, title, text]) => {
      const b = el("button", "", "card");
      b.append(el("span", icon, "icon"), el("strong", title));

      b.addEventListener("click", () => {
        if (b.classList.contains("open")) return;
        b.classList.add("open");
        b.append(el("span", text));

        if (document.querySelectorAll(".card.open").length === 3) {
          $("unlock").hidden = false;
        }
      });

      $("cards").append(b);
    });
  };

  let chosen = false;

  [
    ["त्यांनी आणलेला आनंद.", "असा आनंद सगळ्यांना जाणवणारा प्रकाश असतो.", "#D9BC83"],
    ["त्यांनी दिलेल्या आठवणी.", "हो. छोटे क्षणच कायम लक्षात राहतात.", "#9666E8"],
    ["त्यांच्या मनातला दयाळूपणा.", "दयाळूपणा ही शांत जादू आहे, ती कायम राहते.", "#F1A5CE"]
  ].forEach(([a, r, color], i) => {
    const b = el("button", a, "btn");

    b.addEventListener("click", () => {
      if (chosen) return;
      chosen = true;

      b.classList.add("pick" + i);
      $("reply").style.color = color;
      $("reply").textContent = r;

      LS.burst(innerWidth / 2, innerHeight / 2, 40, i === 2);
      LS.later(LS.next, 2800);
    });

    $("answers").append(b);
  });

  LS.enter[4] = () => {
    chosen = false;
    $("reply").textContent = "";
    [...$("answers").children].forEach(b => b.className = "btn");
  };

  let unlocked = false;

  const attempt = () => {
    if (unlocked) return;

    // नवीन पासवर्ड: Pratik
    if ($("word").value.trim().toLowerCase() === "pratik") {
      unlocked = true;

      $("hint").textContent = "कुलूप उघडतंय...";
      document.querySelector(".key").classList.add("turn");

      LS.burst(innerWidth / 2, innerHeight / 3, 90);
      LS.later(LS.next, 1600);

    } else {
      $("hint").textContent = "चुकीचं नाव! पुन्हा प्रयत्न कर ❤️";

      $("word").classList.remove("shake");
      void $("word").offsetWidth;
      $("word").classList.add("shake");
    }
  };

  $("try").addEventListener("click", attempt);

  $("word").addEventListener("keydown", e => {
    if (e.key === "Enter") attempt();
  });

  LS.enter[5] = () => {
    unlocked = false;
    $("word").value = "";

    // नवीन संकेत
    $("hint").textContent = "संकेत: तुझ्या आवडत्या माणसाचं नाव ❤️";

    document.querySelector(".key").classList.remove("turn");
  };

  $("open").addEventListener("click", () => {
    $("open").disabled = true;
    $("door").classList.add("opened");
    LS.play("door");
    LS.later(LS.next, 3000);
  });

  LS.enter[6] = () => {
    $("open").disabled = false;
    $("door").classList.remove("opened");
  };

  $("heart").addEventListener("click", () => {
    $("heart").disabled = true;
    $("heart").classList.add("pulse");

    $("secret").textContent =
      "तुला वाटतं त्यापेक्षा तू खूप जास्त लाडकी आहेस.";

    LS.burst(innerWidth / 2, innerHeight * .65, 60, true);
    LS.later(LS.next, 3200);
  });

  LS.enter[7] = () => {
    $("heart").disabled = false;
    $("heart").classList.remove("pulse");
    $("secret").textContent = "";
  };

  $("env").addEventListener("click", () => {
    $("env").disabled = true;
    $("env").classList.add("opened");
    LS.play("envelope");

    LS.later(() => {
      $("env").hidden = true;
      $("letter").hidden = false;
      $("toReveal").hidden = false;

      type(
        $("letter"),
        C.letter + (C.sender ? "\n\n" + C.sender : ""),
        () => {
          $("from").hidden = false;
        }
      );
    }, 900);
  });

  $("from").append(
    ...LS.photo(
      C.senderPhoto,
      "हे सरप्राइज बनवणारी व्यक्ती आणि " + C.name,
      "हे तुझ्यासाठी बनवणाऱ्याकडून एक आठवण"
    ).childNodes
  );

  LS.enter[8] = () => {
    $("env").disabled = false;
    $("env").classList.remove("opened");
    $("env").hidden = false;
    $("letter").hidden = $("from").hidden = $("toReveal").hidden = true;
  };

  const celebrate = () => {
    const p = $("party");
    p.textContent = "";
    $("count").textContent = "";
    p.hidden = false;

    const cake = el("div", "", "cake");
    cake.setAttribute("role", "img");
    cake.setAttribute("aria-label", "मेणबत्त्या असलेला वाढदिवसाचा केक");

    for (let i = 0; i < 3; i++) {
      cake.append(el("i", ""));
    }

    const again = el("button", "गोष्ट पुन्हा पाहा", "btn");
    again.addEventListener("click", () => LS.go(0));

    p.append(
      el("h2", "वाढदिवसाच्या हार्दिक शुभेच्छा", "title"),
      el("h2", C.name.toUpperCase(), "title name"),
      el("p", C.nicknames[0].toUpperCase(), "big"),
      el("p", "आमची लाडकी " + C.nicknames[1], "big"),
      el("p", C.date),
      LS.photo(
        C.mainPhoto,
        C.name + " जांभळ्या पोशाखात, पांढरी टोपी आणि गॉगलसह",
        ""
      ),
      cake,
      el("p", C.final, "message"),
      again
    );

    LS.party(true);
    LS.play("celebrate");
  };

  LS.enter[9] = () => {
    $("party").hidden = true;
    $("count").textContent = "";

    [5, 4, 3, 2, 1].forEach((n, i) => {
      LS.later(() => {
        $("count").textContent = n;
      }, 2000 + i * 1000);
    });

    LS.later(celebrate, 7000);
  };

})();
