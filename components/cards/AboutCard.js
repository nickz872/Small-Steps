import { brand } from "@/lib/brand";

// About the app, the credit, and the emergency button.
export default function AboutCard() {
  return (
    <section className="card" id="about">
      <div className="tag">About</div>
      <h1>{brand.appName}</h1>
      <p>Small Steps helps you move toward goals you choose, at your own pace. You won't find anyone else's timeline here.</p>
      <p>It is free for everyone. No ads, no payments, no upgrades.</p>
      <p>{brand.credit}</p>
      <p className="note">In an emergency, or if you're having thoughts of suicide:</p>
      <a className="call911" href="tel:911">Call 911</a>
    </section>
  );
}
