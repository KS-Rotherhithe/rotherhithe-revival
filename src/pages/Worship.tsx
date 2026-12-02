import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import ScrollReveal from "@/components/ScrollReveal";
import worshipImg from "@/assets/worship-hero.jpeg";

export default function Worship() {
  return (
    <Layout>
      <PageHero
        title="Worship"
        subtitle="Join us for worship at St Mary the Virgin, Rotherhithe. All are welcome."
        imageSrc={worshipImg}
      />

      <section className="py-16 md:py-24">
        <div className="container max-w-3xl">
          <ScrollReveal>
            <h2 className="font-serif text-3xl font-semibold mb-6">Service Times</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 pr-4 font-semibold">Day</th>
                    <th className="text-left py-3 pr-4 font-semibold">Time</th>
                    <th className="text-left py-3 font-semibold">Service</th>
                  </tr>
                </thead>
                <tbody className="text-muted-foreground">
                  <tr className="border-b border-border/50">
                    <td className="py-3 pr-4">Sunday</td>
                    <td className="py-3 pr-4">10:00am</td>
                    <td className="py-3">Parish Eucharist</td>
                  </tr>
                  <tr className="border-b border-border/50">
                    <td className="py-3 pr-4">Sunday</td>
                    <td className="py-3 pr-4">6:00pm</td>
                    <td className="py-3">Evensong</td>
                  </tr>
                  <tr className="border-b border-border/50">
                    <td className="py-3 pr-4">Tuesday &amp; Thursday</td>
                    <td className="py-3 pr-4">12:00 noon</td>
                    <td className="py-3">Eucharist</td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4">Friday &amp; Saturday</td>
                    <td className="py-3 pr-4">10:00am</td>
                    <td className="py-3">Eucharist</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-sm text-muted-foreground mt-4 italic">
              Benediction is usually on festivals and the first Sunday of the month.
            </p>
            <a
              href="https://www.achurchnearyou.com/church/778/service-and-events/calendar/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-6 py-3 rounded-md font-medium text-sm hover:opacity-90 active:scale-[0.97] transition-all mt-6"
            >
              Events calendar
            </a>
            <h2 className="font-serif text-3xl font-semibold mt-12 mb-6">Christmas Services</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 pr-4 font-semibold">Day</th>
                    <th className="text-left py-3 pr-4 font-semibold">Time</th>
                    <th className="text-left py-3 font-semibold">Service</th>
                  </tr>
                </thead>
                <tbody className="text-muted-foreground">
                  <tr className="border-b border-border/50">
                    <td className="py-3 pr-4">20 Dec</td>
                    <td className="py-3 pr-4">6:00pm</td>
                    <td className="py-3">Nine Lessons service with Carols</td>
                  </tr>
                  <tr className="border-b border-border/50">
                    <td className="py-3 pr-4">24 Dec</td>
                    <td className="py-3 pr-4">6:00pm</td>
                    <td className="py-3">Christingle service</td>
                  </tr>
                  <tr className="border-b border-border/50">
                    <td className="py-3 pr-4">24 Dec</td>
                    <td className="py-3 pr-4">11:30pm</td>
                    <td className="py-3">Midnight Mass</td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4">25 Dec</td>
                    <td className="py-3 pr-4">10:00am</td>
                    <td className="py-3">Sung Mass with Carols</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-secondary">
        <div className="container max-w-3xl">
          <ScrollReveal>
            <h2 className="font-serif text-3xl font-semibold mb-6">What to Expect</h2>
            <div className="prose prose-lg max-w-none text-muted-foreground">
              <p>
                St Mary's is a Church of England parish in the Anglo-Catholic tradition within the Diocese of Southwark. Our worship centres on the Eucharist.
              </p>
              <p>
                You don't need to know the order of service — just come as you are. Service booklets are provided, and someone will greet you at the door.
              </p>
              <p>
                Our main service is the <strong className="text-foreground">Parish Eucharist on Sundays at 10am</strong>. It typically lasts about an hour, and it's a great opportunity to hear our 18th century{" "}
                <Link to="/visit/the-organ" className="text-accent hover:underline">
                  organ
                </Link>
                . After the service, everyone is welcome to stay for teas, coffees, and conversation.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container max-w-3xl">
          <ScrollReveal>
            <h2 className="font-serif text-3xl font-semibold mb-6">Baptisms, Weddings &amp; Funerals</h2>
            <div className="space-y-8">
              <div>
                <h3 className="font-serif text-xl font-semibold mb-3">Baptisms</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Baptisms at St Mary's are usually for people resident in the parish, but we recognise that for many people St Mary's is a spiritual home. You are most welcome.
                </p>
              </div>

              <div>
                <h3 className="font-serif text-xl font-semibold mb-3">Weddings</h3>
                <p className="text-muted-foreground leading-relaxed">
                  St Mary's is a beautiful and historic setting for a wedding. Available if you live in the parish, are a regular worshipper, or have an appropriate connection with the church. Check if your postcode falls within the parish boundaries{" "}
                  <a
                    href="https://www.achurchnearyou.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent hover:underline"
                  >
                    here
                  </a>
                  .
                </p>
              </div>

              <div>
                <h3 className="font-serif text-xl font-semibold mb-3">Funerals</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Funerals may be arranged through your undertaker, who will contact us on behalf of the family.
                </p>
              </div>

              <div className="bg-secondary rounded-lg p-6">
                <p className="text-foreground font-medium">
                  Contact: Rev Mark Nicholls —{" "}
                  <a href="mailto:mmarini2001@aol.com" className="text-accent hover:underline">
                    mmarini2001@aol.com
                  </a>
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </Layout>
  );
}
