// main.js — mobile menu, sticky-nav shadow, reveal-on-scroll, contact form.
(function () {
  "use strict";

  /* ---- Google Analytics ---- */
  // Third-party, so it is fetched only after the page has loaded and the browser is idle.
  // It runs on the live site alone, and reports the address without its query string.
  var gaMeta = document.querySelector('meta[name="ga-measurement-id"]');
  if (gaMeta && /(^|\.)skylanex\.com$/.test(location.hostname) && !/^\/(login|signup)\b/.test(location.pathname)) {
    var loadAnalytics = function () {
      window.dataLayer = window.dataLayer || [];
      var gtag = function () { window.dataLayer.push(arguments); };
      gtag("js", new Date());
      gtag("config", gaMeta.content, { page_location: location.origin + location.pathname });
      var tag = document.createElement("script");
      tag.async = true;
      tag.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(gaMeta.content);
      document.head.appendChild(tag);
    };
    window.addEventListener("load", function () {
      (window.requestIdleCallback || function (run) { setTimeout(run, 1); })(loadAnalytics);
    });
  }

  // A step a visitor took; nothing happens where analytics isn't running.
  var track = function (name) {
    if (window.dataLayer) { (function () { window.dataLayer.push(arguments); })("event", name); }
  };
  document.addEventListener("click", function (e) {
    if (e.target.closest && e.target.closest('a[href^="/signup"]')) { track("sign_up_start"); }
  });

  /* ---- Newsletter signup ---- */
  var newsletter = document.querySelector("form[data-newsletter]");
  if (newsletter) {
    newsletter.addEventListener("submit", function () { track("newsletter_submit"); });
    fetch(newsletter.getAttribute("action") + "/open?brand=" + encodeURIComponent(newsletter.getAttribute("data-newsletter")))
      .then(function (r) { return r.json(); })
      .then(function (state) { newsletter.hidden = !state.open; })
      .catch(function () { /* stays hidden */ });
  }

  /* ---- Mobile menu ---- */
  var toggle = document.getElementById("menu-toggle");
  var menu = document.getElementById("mobile-menu");
  if (toggle && menu) {
    var header = document.getElementById("site-nav");
    var behind = document.querySelectorAll("body > main, body > footer");
    var isOpen = function () { return menu.classList.contains("is-open"); };
    var setOpen = function (open) {
      menu.classList.toggle("is-open", open);
      toggle.classList.toggle("is-open", open);
      document.body.classList.toggle("menu-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      // the page the menu covers is out of reach of the keyboard and screen readers
      behind.forEach(function (el) { el.inert = open; });
    };
    // Safari takes the focus off a menu link when the button is pressed, and doesn't give it
    // to the button. So it is noted before the press, and only then moved to the button:
    // a plain tap had no focus to keep, and gets no focus ring.
    var focusWasInMenu = false;
    toggle.addEventListener("pointerdown", function () {
      focusWasInMenu = menu.contains(document.activeElement);
    });
    toggle.addEventListener("click", function () {
      setOpen(!isOpen());
      if (focusWasInMenu) toggle.focus();
      focusWasInMenu = false;
    });
    // close when a link is tapped
    menu.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { setOpen(false); });
    });
    document.addEventListener("keydown", function (e) {
      if (!isOpen()) return;
      if (e.key === "Escape") {
        setOpen(false);
        toggle.focus();
      } else if (e.key === "Tab") {
        // Tab goes round the header and the menu, and never leaves them
        var stops = [header, menu].reduce(function (all, part) {
          return all.concat(Array.from(part.querySelectorAll("a[href], button")));
        }, []).filter(function (el) { return el.getClientRects().length; });
        var first = stops[0], last = stops[stops.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
    // the full menu takes over on a wide screen, where the button that closes this one is gone
    window.addEventListener("resize", function () {
      if (isOpen() && !toggle.getClientRects().length) setOpen(false);
    });
  }

  /* ---- Sticky nav shadow after scroll ---- */
  var navEl = document.getElementById("site-nav");
  if (navEl) {
    var onScroll = function () {
      navEl.classList.toggle("scrolled", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---- Reveal on scroll ---- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
    );
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---- Contact form: POST to the API, mailto only if it is unreachable ---- */
  var form = document.getElementById("contact-form");
  if (form) {
    // Google's "I'm not a robot" box. Its script is large and third-party, so it is
    // fetched only as the box nears the screen. The API checks the token.
    var captchaHolder = form.querySelector("[data-recaptcha]");
    var captcha = null, captchaWidget;
    if (captchaHolder) {
      window.onRecaptchaLoad = function () {
        captchaWidget = window.grecaptcha.render(captchaHolder, {
          sitekey: captchaHolder.getAttribute("data-recaptcha"),
          theme: "dark",
          size: captchaHolder.clientWidth < 304 ? "compact" : "normal"
        });
        captcha = window.grecaptcha;
      };
      var captchaNear = new IntersectionObserver(function (entries) {
        if (!entries.some(function (entry) { return entry.isIntersecting; })) { return; }
        captchaNear.disconnect();
        var script = document.createElement("script");
        script.async = true;
        script.src = "https://www.google.com/recaptcha/api.js?render=explicit&onload=onRecaptchaLoad";
        script.onerror = function () {
          captchaHolder.textContent =
            "The \"I'm not a robot\" box didn't load. Please turn off your ad blocker and reload the page.";
        };
        document.head.appendChild(script);
      }, { rootMargin: "400px" });
      captchaNear.observe(captchaHolder);
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var note = document.getElementById("form-note");
      var data = new FormData(form);
      var name = (data.get("name") || "").toString().trim();
      var email = (data.get("email") || "").toString().trim();
      var topic = (data.get("topic") || "").toString().trim();
      var message = (data.get("message") || "").toString().trim();

      function say(text, tone) {
        if (!note) { return; }
        note.textContent = text;
        note.className = "mt-3 text-sm " + tone;
      }
      // Contact-form status text, on the same ladder as everything else — rose-400 read
      // 7.34 and surface-400 read 4.09 against the page, both under the 8.2 caption floor
      // the design system sets. These clear it: rose-300 10.45, emerald-400 10.27,
      // fg-muted 8.50.
      var BAD = "text-rose-300", OK = "text-emerald-400", MUTED = "text-fg-muted";

      if (!name || !email || !message) {
        say("Please add your name, email, and a short message.", BAD);
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        say("That email address doesn't look right — please check it.", BAD);
        return;
      }

      var token = captcha ? captcha.getResponse(captchaWidget) : "";
      if (captchaHolder && !token) {
        say("Please tick \"I'm not a robot\" first.", BAD);
        return;
      }

      var to = form.getAttribute("data-email") || "info@skylanex.com";
      var endpoint = form.getAttribute("data-endpoint") || "/api/contact";
      var subject = "Skylanex inquiry" + (topic ? " — " + topic : "") + " — " + name;
      var body =
        "Name: " + name + "\n" +
        "Email: " + email + "\n" +
        (topic ? "Service: " + topic + "\n" : "") +
        "\n" + message + "\n";

      var submitBtn = form.querySelector('button[type="submit"]');
      if (submitBtn) { submitBtn.disabled = true; }
      say("Sending…", MUTED);

      fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subject: subject,
          message: body,
          reply_to: email,
          captcha: token
        })
      })
        .then(function (res) {
          if (res.ok) { return null; }
          // The server answered — that is a verdict, not an outage. Report it as
          // one instead of dumping the visitor into a mail client they may not have.
          return res.json().catch(function () { return null; }).then(function (json) {
            var e = new Error("http");
            e.answered = true;
            e.status = res.status;
            e.detail = json && (json.detail || json.message);
            throw e;
          });
        })
        .then(function () {
          form.reset();
          track("generate_lead");
          say("Thanks — your message has been sent.", OK);
        })
        .catch(function (err) {
          if (err && err.answered) {
            if (err.status === 429) {
              say("You've sent a few messages already — please try again later, or email " + to + ".", BAD);
            } else {
              say((err.detail || "That didn't go through.") + " You can also email " + to + ".", BAD);
            }
            return;
          }
          // Genuinely unreachable — fall back to the visitor's email client.
          window.location.href =
            "mailto:" + to + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
          say("Opening your email app instead… or email " + to + " directly.", MUTED);
        })
        .finally(function () {
          if (submitBtn) { submitBtn.disabled = false; }
          // A token works only once.
          if (captcha) { captcha.reset(captchaWidget); }
        });
    });
  }

  // ── One media element at a time, page-wide ────────────────────────────────
  //
  // The films and the SpokenVerse clips sit a screen apart and neither knows the
  // other exists, so the registry that keeps them from talking over each other
  // lives out here rather than inside either. Whoever starts playing hands in the
  // function that stops it again.
  var stopPlaying = null;
  function claimPlayback(stop) {
    if (stopPlaying && stopPlaying !== stop) { stopPlaying(); }
    stopPlaying = stop;
  }
  function releasePlayback(stop) {
    if (stopPlaying === stop) { stopPlaying = null; }
  }

  // ── Films: poster now, video only on request ──────────────────────────────
  //
  // The short films are 6-13 MB each and there are six on the page. Marking them
  // preload="none" would still cost a request apiece and give the browser a
  // decision to second-guess, so there is no <video> at all until someone asks
  // for one: the poster is a button, and the button builds the player.
  var films = document.querySelectorAll(".film[data-video]");
  films.forEach(function (btn) {
    // The poster and its overlays stay in the DOM so closing is just a matter of
    // dropping the video back off the top of them.
    function stop() {
      var v = btn.querySelector("video");
      if (v) { v.pause(); v.remove(); }
      btn.classList.remove("is-playing");
      releasePlayback(stop);
    }
    btn.addEventListener("click", function () {
      claimPlayback(stop);
      if (btn.querySelector("video")) { return; }

      var video = document.createElement("video");
      video.src = btn.getAttribute("data-video");
      video.controls = true;
      video.autoplay = true;
      video.playsInline = true;
      video.setAttribute("aria-label", btn.getAttribute("data-title") || "Film");
      video.className = "absolute inset-0 h-full w-full bg-surface-950 object-contain";
      btn.appendChild(video);
      btn.classList.add("is-playing");
      video.addEventListener("ended", stop);
    });
  });

  // ── Video examples: one frame, a poster per clip ──────────────────────────
  //
  // SpokenVerse's panel on /phansora. The frame holds a poster button per clip,
  // all but the selected one `hidden`; the chips and the arrows pick which. As
  // with the films there is no <video> until a poster is pressed — and then it is
  // the native player, added to the frame beside the posters rather than inside
  // one, because its controls cannot live inside a button.
  document.querySelectorAll("[data-reel]").forEach(function (reel) {
    var frame = reel.querySelector("[data-reel-frame]");
    var posters = Array.prototype.slice.call(reel.querySelectorAll("[data-reel-poster]"));
    var chips = Array.prototype.slice.call(reel.querySelectorAll("[data-reel-chip]"));
    var prev = reel.querySelector("[data-reel-prev]");
    var next = reel.querySelector("[data-reel-next]");
    var count = reel.querySelector("[data-reel-count]");
    var status = reel.querySelector("[data-reel-status]");
    if (!frame || !posters.length) { return; }
    var current = 0;
    var video = null;

    function stop() {
      if (!video) { return; }
      // Focus goes back to the poster only if it was on the player. When another
      // clip on the page takes over, the reader is already somewhere else.
      var hadFocus = document.activeElement === video;
      video.pause();
      video.remove();
      video = null;
      posters[current].hidden = false;
      if (hadFocus) { posters[current].focus(); }
      releasePlayback(stop);
    }

    // aria-disabled rather than disabled: pressing "next" onto the last clip would
    // otherwise disable the button under the reader's focus and drop it on <body>.
    function paintSteps() {
      if (prev) { prev.setAttribute("aria-disabled", current === 0 ? "true" : "false"); }
      if (next) { next.setAttribute("aria-disabled", current === posters.length - 1 ? "true" : "false"); }
    }

    function select(i) {
      if (i < 0 || i >= posters.length || i === current) { return; }
      stop();
      posters[current].hidden = true;
      current = i;
      posters[current].hidden = false;
      chips.forEach(function (chip, k) {
        if (k === current) { chip.setAttribute("aria-current", "true"); }
        else { chip.removeAttribute("aria-current"); }
      });
      paintSteps();
      if (count) { count.textContent = String(current + 1); }
      if (status) {
        status.textContent = (posters[current].getAttribute("data-title") || "Clip") +
          ", " + (current + 1) + " of " + posters.length;
      }
    }

    posters.forEach(function (poster) {
      poster.addEventListener("click", function () {
        if (video) { return; }
        claimPlayback(stop);
        video = document.createElement("video");
        video.src = poster.getAttribute("data-video");
        video.controls = true;
        video.autoplay = true;
        video.playsInline = true;
        video.setAttribute("aria-label", poster.getAttribute("data-title") || "Video");
        video.className = "absolute inset-0 h-full w-full bg-black object-contain";
        video.addEventListener("ended", stop);
        frame.appendChild(video);
        poster.hidden = true;
        // The button that was pressed has just gone, so focus follows it onto the
        // player — where Space pauses — instead of falling back to the page.
        video.focus();
      });
    });

    chips.forEach(function (chip, k) {
      chip.addEventListener("click", function () { select(k); });
    });
    if (prev) { prev.addEventListener("click", function () { select(current - 1); }); }
    if (next) { next.addEventListener("click", function () { select(current + 1); }); }
    paintSteps();
  });
})();
