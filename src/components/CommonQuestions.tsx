import { FAQS } from "@/lib/business";

export default function CommonQuestions() {
  return (
    <section className="faq sec" id="questions">
      <div className="wrap">
        <h2>GOOD TO KNOW</h2>
        <div className="qs">
          {FAQS.map((f) => (
            <div className="qa" key={f.q}>
              <h3>{f.q}</h3>
              <p>
                {f.a}
                {f.link && (
                  <>
                    {" "}
                    <a href={f.link.href}>{f.link.label}</a>
                  </>
                )}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
