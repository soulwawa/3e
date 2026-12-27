import { profile } from "@/data/profile";
import { Icon } from "./Icon";

export default function Contact() {
  return (
    <section id="contact" className="ruled reach">
      <h2 className="section-title">연락처</h2>
      {profile.socials.map((item) => {
        const email = item.icon === "mail";
        return (
          <a
            href={item.href}
            target={email ? undefined : "_blank"}
            rel="noopener noreferrer"
            key={item.label}
          >
            {email ? item.href.slice(7) : item.label}
            <Icon name="arrow" />
          </a>
        );
      })}
    </section>
  );
}
