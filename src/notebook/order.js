// Ordering Protein 11: how many, which day, where, and who. The WhatsApp bot knows the prices and the
// delivery days, and emails the order to harsha@thefoodlab.in. Nothing is paid here.
import { get, isEmail, isNumber, line, phone, post } from "./phone";

const rupees = (n) => "₹" + n.toLocaleString("en-IN");
const pinIn = (t) =>
  (t.match(/\d+(?: \d+)*/g) || [])
    .flatMap((x) => (/^\d{3} \d{3}$/.test(x) ? x.replace(" ", "") : x.split(" ")))
    .filter((x) => x.length == 6)
    .at(-1);

export const order = (still) => {
  const got = {};
  let step = "",
    shop,
    asked;
  const pack = (n) => shop.packs.find((x) => x.qty == n);

  const ask = async (s) => {
    step = "";
    p.offer([], s == "name" || s == "contact" ? " " : ""); // the keyboard stays up between things to write
    if (s == "qty") {
      if (!shop) await p.say("Hi. Every bar is made fresh for the day you pick.");
      if (!shop) shop = await p.during(asked);
      if (!shop || !shop.packs) return sorry("The order book isn’t opening just now.");
      await p.say("How many would you like?");
      step = s;
      counts(shop.packs.slice(0, 4));
    } else if (s == "date") {
      const free = got.qty >= shop.freeQty ? "delivered free" : `delivered free ${shop.zoneText}`;
      await p.say(`${got.qty} bars, ${rupees(pack(got.qty).amount)}, ${free}.`, `We deliver on ${shop.on}. Which day?`);
      step = s;
      dates();
    } else if (s == "address") {
      await p.say("And where to, in Bengaluru?");
      step = s;
      p.offer([], "flat, area, pincode", { fill: "street-address", focus: true });
    } else if (s == "name") {
      await p.say("Good. Who is it for?");
      step = s;
      p.offer([], "your name", { fill: "name", focus: true });
    } else if (s == "contact") {
      await p.say(`Last one, ${got.name}. Your WhatsApp number or email? We’ll confirm there, with how to pay.`);
      p.fine("Used only for your order.");
      step = s;
      p.offer([], "number or email", { fill: "tel", focus: true });
    }
  };
  // Everything read back, and one tap to send it.
  const review = async () => {
    step = "";
    p.offer([], "");
    const free = got.qty >= shop.freeQty ? ", delivered free" : "";
    await p.say(`${got.qty} bars for ${day()}, ${rupees(pack(got.qty).amount)}${free}. All good?`);
    p.press("Send my order", () => {
      p.put("Send my order", "you");
      send();
    });
    step = "review";
    p.offer([["again", "start again"]], "", { hint: "tap to send" });
  };
  const counts = (list) => p.offer(list.map((x) => [String(x.qty), `${x.qty} for ${rupees(x.amount)}`]), "or another number");
  const dates = () =>
    p.offer(
      shop.days.map((d) => [d.date, d.label.replace(",", "")]),
      "",
      { hint: "tap a day" },
    );

  // The answer doesn't work yet: say why, and ask the same thing again.
  const again = async (s, t, show) => {
    step = "";
    await p.say(t);
    step = s;
    show();
  };
  const count = (value) => {
    const n = parseInt(value.replace(/\D/g, ""), 10),
      all = shop.packs,
      most = all.at(-1).qty;
    if (pack(n)) {
      got.qty = n;
      return true;
    }
    if (!n) again("qty", "How many bars? A number is enough.", () => counts(all.slice(0, 4)));
    else if (n > most) again("qty", `That’s a feast. Up to ${most} here; for more, write to us.`, () => counts(all.slice(-2)));
    else if (n < all[0].qty) again("qty", `The smallest order is ${all[0].qty}.`, () => counts(all.slice(0, 2)));
    else {
      const near = all.filter((x) => Math.abs(x.qty - n) < shop.pack);
      again("qty", `They come in packs of ${shop.pack}. ${near.map((x) => x.qty).join(" or ")}?`, () => counts(near));
    }
  };
  const place = (value) => {
    // "And the pincode?" adds to what was already written
    const whole = got.half ? `${got.half}, ${value}` : value,
      pin = pinIn(whole),
      box = () => p.offer([], got.half ? "pincode" : "flat, area, pincode", { fill: got.half ? "postal-code" : "street-address", focus: true });
    if (!pin) {
      got.half = whole;
      again("address", "And the pincode?", box);
    } else if (!pin.startsWith("56")) {
      got.half = "";
      again("address", "We only deliver in Bengaluru for now. Another address?", box);
    } else if (whole.length < 16) {
      got.half = "";
      again("address", "And the flat or house, and the area?", box);
    } else {
      got.half = "";
      got.address = whole;
      return true;
    }
  };

  const send = async () => {
    step = "";
    p.offer([], "");
    const { qty, date, address, name, contact } = got;
    const r = await p.during(post("order", { qty, date, address, name, contact }));
    if (r.ok) {
      window.gtag && window.gtag("event", "protein11_ordered", { location: "order_chat", quantity: got.qty });
      return r.told ? thanks(r) : p.carry(letter(r.id), () => thanks(r));
    }
    if (r.why == "day" && r.days) {
      shop.days = r.days;
      return again("date", "That day just closed, sorry. These are open.", dates);
    }
    if (r.why == "contact") return number();
    if (r.why == "address" || r.why == "place")
      return again("address", "Could you write the full address once more, with the pincode?", () =>
        p.offer([], "flat, area, pincode", { fill: "street-address", focus: true }),
      );
    sorry("That didn’t go through, sorry.", true);
  };
  const number = () => {
    got.contact = "";
    return again("contact", "That doesn’t look like a number or an email. Once more?", () =>
      p.offer([], "number or email", { fill: "tel", focus: true }),
    );
  };

  const day = () => shop?.days?.find((d) => d.date == got.date)?.label.replace(",", "");
  const letter = (id) =>
    p.mail(
      "Order Protein 11" + (id ? ` (${id})` : ""),
      "Hi Food Lab, I'd like to order Protein 11.\n\n" +
        line("Number of bars", got.qty || " ") +
        line("Delivery day", day()) +
        line("Address in Bengaluru", got.address || got.half || " ") +
        line("Name", got.name) +
        line("Reach me at", got.contact) +
        line("Order", id),
    );
  const thanks = (r) => {
    const total = r.free
      ? `${rupees(r.amount)}, delivered free.`
      : `${rupees(r.amount)}. Delivery is free ${shop.zoneText}; any further, we’ll tell you the cost first.`;
    p.thanks(got.name, [`${got.qty} bars`, day()], [total, "We’ll confirm, with how to pay, at"], got.contact);
  };
  // Only when ordering here is not possible: the same answers, ready in an email.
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
    if (!s || (!value && s != "retry")) return;
    clear();
    if (s == "retry") {
      p.box.querySelector(".do")?.remove();
      return send();
    }
    p.put(label.trim(), "you");
    if (s == "review") {
      p.box.querySelector(".do")?.remove();
      for (const k in got) delete got[k];
      return ask("qty");
    }
    if (s == "qty" && !count(value)) return;
    if (s == "date") got.date = value;
    if (s == "address" && !place(value)) return;
    if (s == "name") got.name = value.slice(0, 60);
    if (s == "contact") {
      if (!isEmail(value) && !isNumber(value)) return number();
      got.contact = value;
    }
    // Sent back for one answer only: everything else is already here.
    if (got.contact) return review();
    ask({ qty: "date", date: "address", address: "name", name: "contact" }[s]);
  };

  const p = phone(document.getElementById("buy"), still, {
    link: /^Order Protein 11/,
    reply,
    begin() {
      asked = get("bars");
      ask("qty");
    },
  });
};
