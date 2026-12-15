import { commissions } from "@/data/commissions";
import Discord from "./Discord";

export default function Contact() {
  const { minimumUsd, minimumRobux, usdMethods } = commissions;
  const net = minimumRobux.toLocaleString("en-US");
  const creatorShare = 0.7;
  const passPrice = (Math.ceil(minimumRobux / creatorShare / 10) * 10).toLocaleString("en-US");

  return (
    <section className="split" id="contact">
      <div>
        <h2>Commissions</h2>
        <p className="availability">{commissions.availability}</p>
      </div>
      <div className="prose">
        <p>Projects start at <strong>${minimumUsd} USD</strong> or <strong>{net} Robux</strong> after Roblox’s fee.</p>
        <dl id="process">
          <div><dt>USD</dt><dd>{usdMethods}</dd></div>
          <div><dt>Robux</dt><dd>{net} Robux by group payout or about {passPrice} Robux by game pass. I’ll confirm the pass price before you pay.</dd></div>
          <div><dt>Revisions</dt><dd>Five free revisions after delivery.</dd></div>
        </dl>
        <p>For a quote, send me a Discord message with what you need, your budget, and your deadline.</p>
        <Discord />
      </div>
    </section>
  );
}
