// The Fit Call: two questions, a day, a time and where to send the link. The WhatsApp bot keeps the calendar,
// so a time booked there or here is gone from both. The booking emails harsha@thefoodlab.in by itself.
import { get, isEmail, isNumber, line, phone, post } from "./phone";

export const chat = (still) => {
  const got = {};
  let step = "",
    days,
    booked,
    calendar;
  const same = (...a) => a.map((x) => [x, x]);

  const ask = async (s) => {
    step = "";
    p.offer([], s == "contact" ? " " : ""); // the keyboard stays up between the name and the number
    if (s == "stuck") {
      await p.say("Hi. A few taps and your free call is booked.", "First: what’s the part that never quite works?");
      step = s;
      p.offer(same("4 pm", "Weekends", "Dinner at ten", "I get bored"), "or write here");
    } else if (s == "tried") {
      await p.say("Ah. That one.", "And what have you already tried?");
      step = s;
      p.offer(same("Everything", "Keto, twice", "An app", "Nothing yet"), "or write here");
    } else if (s == "day") {
      if (!days) {
        await p.say("No judgement. Let me look at the diary.");
        days = await p.during(calendar);
        if (!days) return sorry("The diary isn’t opening just now.");
      }
      if (!days.length) return sorry("The next two weeks are full.");
      await p.say("Which day suits you?");
      step = s;
      p.offer(
        days.map((d) => [d.date, d.label.replace(",", "")]),
        "",
        { hint: "tap a day" },
      );
    } else if (s == "time") {
      const d = days.find((x) => x.date == got.date);
      const away = new Date().getTimezoneOffset() != -330;
      await p.say(away ? "What time? These are in India time." : "And what time?");
      step = s;
      p.offer([...d.times.map((t) => [t.at, t.label.toLowerCase()]), ["", "another day"]], "", { hint: "tap a time" });
    } else if (s == "name") {
      await p.say("Good. What should we call you?");
      step = s;
      p.offer([], "your name", { fill: "given-name", focus: true });
    } else if (s == "contact") {
      await p.say(`Last one, ${got.name}. Where should we send the call link: WhatsApp or email?`);
      p.fine("Used only to arrange your call.");
      step = s;
      p.offer([], "number or email", { fill: "tel", focus: true });
    }
  };

  // Everything read back, and one tap to book it.
  const day = () => days?.find((x) => x.date == got.date);
  const hour = () => day()?.times.find((t) => t.at == got.time);
  const when = () => [day().label.replace(",", ""), hour().label.toLowerCase()];
  const review = async () => {
    step = "";
    p.offer([], "");
    await p.say(`${when().join(", ")}. Twenty minutes, free. All good?`);
    p.press("Book my call", () => {
      p.put("Book my call", "you");
      send();
    });
    step = "review";
    p.offer([["day", "another time"]], "", { hint: "tap to book" });
  };

  const send = async () => {
    step = "";
    p.offer([], "");
    const r = await p.during(post("book", got));
    if (r.ok) {
      window.gtag && window.gtag("event", "fit_call_booked", { location: "fit_call_chat" });
      booked = when();
      return r.told === false ? p.carry(letter(r.id), thanks) : thanks();
    }
    if (r.why == "taken" && r.days) {
      days = r.days;
      got.time = "";
      await p.say("Someone just took that time, sorry. These are still open.");
      return ask("day");
    }
    if (r.why == "contact") {
      got.contact = "";
      return again();
    }
    sorry("That didn’t go through, sorry.", true);
  };

  const again = async () => {
    step = "";
    await p.say("That doesn’t look like a number or an email. Once more?");
    step = "contact";
    p.offer([], "number or email", { fill: "tel", focus: true });
  };

  const thanks = () => {
    p.thanks(
      got.name,
      booked,
      ["Twenty minutes, free.", "We’ll send the call link to"],
      got.contact,
    );
  };

  // Only when booking here is not possible: the same answers, ready in an email.
  const letter = (id) =>
    p.mail(
      "Book my free 20-min Fit Call" + (id ? ` (${id})` : ""),
      "Hi Food Lab, I'd like to book a free 20-minute Fit Call.\n\n" +
        line("The part that never quite works", got.stuck) +
        line("What I've tried before", got.tried) +
        line("Day and time", got.time && `${got.date}, ${got.time} IST`) +
        line("Name", got.name) +
        line("Reach me at", got.contact) +
        line("Booking", id),
    );
  const sorry = async (t, retry) => {
    await p.say(t);
    p.box.append(letter());
    if (!retry) return p.over();
    step = "retry";
    p.offer([["", "Try again"]], "");
  };

  const reply = (value, label, clear) => {
    value = value.trim();
    const s = step;
    if (!s || (!value && s != "time" && s != "retry")) return;
    clear();
    if (s == "retry") {
      p.box.querySelector(".do")?.remove();
      return send();
    }
    p.put(label.trim(), "you");
    if (s == "review") {
      p.box.querySelector(".do")?.remove();
      return ask("day");
    }
    if (s == "stuck") got.stuck = value;
    if (s == "tried") got.tried = value;
    if (s == "day") got.date = value;
    if (s == "time" && !value) return ask("day");
    if (s == "time") got.time = value;
    if (s == "name") got.name = value.slice(0, 60);
    if (s == "contact") {
      if (!isEmail(value) && !isNumber(value)) return again();
      got.contact = value;
    }
    // After a change of time, the name and number are already here.
    if (s == "contact" || (s == "time" && got.contact)) return review();
    ask({ stuck: "tried", tried: "day", day: "time", time: "name", name: "contact" }[s]);
  };

  const p = phone(document.getElementById("tel"), still, {
    link: /Fit Call/,
    hash: "#book",
    reply,
    begin() {
      calendar = get("times").then((r) => r && r.days);
      ask("stuck");
    },
  });
};
