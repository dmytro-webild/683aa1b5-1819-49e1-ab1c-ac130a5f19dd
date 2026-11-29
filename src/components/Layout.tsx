import { Outlet } from "react-router-dom";
import NavbarFloatingPill from "@/components/navbars/NavbarFloatingPill";
import FooterTrayWordmark from "@/components/sections/footer/FooterTrayWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="chip" data-card="tray" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarFloatingPill
          brand="Wagner Financial"
          navItems={[
            {
              name: "About Us",
              href: "#about"
            },
            {
              name: "Services",
              href: "#services"
            },
            {
              name: "Pricing",
              href: "#pricing"
            },
            {
              name: "Client Reviews",
              href: "#customers"
            },
            {
              name: "FAQ",
              href: "#faq-tray-accordion-1"
            }
          ]}
          cta={{
            text: "Book Consultation",
            href: "#contact-dark-form-card"
          }}
          introDelay={1.2}
        />
      </header>
      <main className="flex-grow" data-button="chip" data-card="tray" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterTrayWordmark
          brand="Wagner Financial"
          wordmark="Wagner Financial"
          columns={[
            {
              title: "Navigation",
              links: [
                {
                  text: "Home",
                  href: "#home"
                },
                {
                  text: "About Us",
                  href: "#about"
                },
                {
                  text: "Services",
                  href: "#services"
                },
                {
                  text: "Advisory Fees",
                  href: "#pricing"
                }
              ]
            },
            {
              title: "Advisory",
              links: [
                {
                  text: "Client Reviews",
                  href: "#customers"
                },
                {
                  text: "FAQ",
                  href: "#faq-tray-accordion-1"
                },
                {
                  text: "Consultation",
                  href: "#contact-dark-form-card"
                }
              ]
            },
            {
              title: "Office",
              links: [
                {
                  text: "100 Federal Street, Boston, MA 02110",
                  href: "#contact-dark-form-card"
                },
                {
                  text: "Mon-Fri: 8:30am - 5:00pm EST",
                  href: "#contact-dark-form-card"
                },
                {
                  text: "Privacy Policy",
                  href: "#"
                }
              ]
            },
            {
              title: "Contact",
              links: [
                {
                  text: "hello@wagnerfinancial.com",
                  href: "mailto:hello@wagnerfinancial.com"
                },
                {
                  text: "LinkedIn",
                  href: "#"
                },
                {
                  text: "Terms & Conditions",
                  href: "#"
                }
              ]
            }
          ]}
          copyright="© 2026 Wagner Financial. All rights reserved."
          topText="Back to top"
        />
      </footer>
    </div>
  );
}
