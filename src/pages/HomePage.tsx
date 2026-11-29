import HeroBoardFrame from "@/components/sections/hero/HeroBoardFrame";
import AboutStatementIconRow from "@/components/sections/about/AboutStatementIconRow";
import FeaturesBentoWidgets from "@/components/sections/features/FeaturesBentoWidgets";
import PricingTrayPlans from "@/components/sections/pricing/PricingTrayPlans";
import FaqTrayAccordion from "@/components/sections/faq/FaqTrayAccordion";
import TestimonialSpotlightCarousel from "@/components/sections/testimonial/TestimonialSpotlightCarousel";
import ContactDarkFormCard from "@/components/sections/contact/ContactDarkFormCard";
import ScrollToneBackdrop from "@/components/kit/ScrollToneBackdrop";
import LoaderChipFill from "@/components/loaders/LoaderChipFill";

export default function HomePage() {
  return (
    <>
      <ScrollToneBackdrop

      />

      <LoaderChipFill
        label="Wagner Financial"
      />

      <div id="home" data-webild-section="HeroBoardFrame" data-webild-section-id="HeroBoardFrame-1" data-section="home">
        <HeroBoardFrame
          className="bg-transparent"
          tag="Wagner Financial"
          title="Clear strategies for your wealth"
          description="We build custom investment plans and provide direct financial consulting to protect and grow what you have earned."
          primaryButton={{
            text: "Start planning",
            href: "#contact-dark-form-card"
          }}
          imageSrc="https://img.b2bpic.net/free-photo/top-view-desk-with-notebook-coffee_23-2148397906.jpg"
          imageAlt="desk with laptop and financial charts"
          introDelay={1.2}
          kpis={[
            {
              label: "Assets advised",
              value: "$100k+",
              delta: "+12%",
              trend: [
                1.2,
                1.4,
                1.5,
                1.7,
                1.8,
                2
              ]
            },
            {
              label: "Client retention",
              value: "98%",
              delta: "+2%"
            },
            {
              label: "Years in practice",
              value: "2+",
              trend: [
                5,
                7,
                10,
                12,
                14,
                15
              ]
            }
          ]}
        />
      </div>

      <div id="about" data-webild-section="AboutStatementIconRow" data-webild-section-id="AboutStatementIconRow-1" data-section="about" data-tone="card">
        <AboutStatementIconRow
          className="bg-transparent"
          title="We deliver transparent advice and structured wealth plans built around your specific goals."
          items={[
            {
              icon: "shield-check",
              title: "Fiduciary Standard",
              description: "We act exclusively in your best interest with clear, unbiased financial guidance."
            },
            {
              icon: "trending-up",
              title: "Tailored Growth",
              description: "Custom investment strategies designed to target sustainable long-term asset growth."
            },
            {
              icon: "landmark",
              title: "Capital Protection",
              description: "Disciplined risk management structures to preserve your wealth across market cycles."
            }
          ]}
        />
      </div>

      <div id="services" data-webild-section="FeaturesBentoWidgets" data-webild-section-id="FeaturesBentoWidgets-1" data-section="services" data-tone="deep" data-gallery>
        <FeaturesBentoWidgets
          className="bg-transparent"
          tag="Services"
          title="How we manage your portfolio"
          description="Disciplined oversight designed for long-term growth and protection."
          backgroundImageSrc="https://img.b2bpic.net/free-photo/business-files-desk-notebook-showing-forex-trading-indexes-prices_482257-84924.jpg"
          items={[
            {
              tag: "Strategy",
              title: "Strategic planning",
              description: "Long-term financial roadmaps tailored to your trajectory.",
              tags: [
                "Equities",
                "Bonds",
                "Real Estate",
                "Private Asset",
                "Liquidity"
              ]
            },
            {
              title: "Growth target",
              description: "Targeted annualized portfolio model returns.",
              value: "12%",
              valueLabel: "projected target"
            },
            {
              title: "Asset management",
              description: "Active portfolio oversight aligned with your investment goals.",
              imageSrc: "https://img.b2bpic.net/free-photo/eyeglasses-diary-laptop-pen-coffee-cup-budget-plan-office-desk_23-2148178562.jpg",
              imageAlt: "Eyeglasses on diary,laptop,pen,coffee cup and budget plan on office desk"
            },
            {
              title: "Risk mitigation",
              description: "Targeted hedging and downside risk protection strategies.",
              rows: [
                {
                  label: "Portfolio diversification",
                  value: "Protected"
                },
                {
                  label: "Liability analysis",
                  value: "Verified"
                },
                {
                  label: "Volatility buffer",
                  value: "Active"
                }
              ]
            },
            {
              title: "Retirement & estate",
              description: "Structuring wealth for long-term preservation and smooth transfer.",
              imageSrc: "https://img.b2bpic.net/free-photo/elegant-desk-composition-view_23-2148975802.jpg",
              imageAlt: "Elegant desk composition above view"
            },
            {
              title: "Client retention",
              description: "Long-term trust built over decades of partnership.",
              value: "98%",
              valueLabel: "client retention rate"
            }
          ]}
        />
      </div>

      <div id="pricing" data-webild-section="PricingTrayPlans" data-webild-section-id="PricingTrayPlans-1" data-section="pricing">
        <PricingTrayPlans
          tag="Advisory Tiers"
          title="Transparent wealth advisory,"
          highlight="flat fees"
          description="Clear engagement terms tailored to your portfolio size and strategic requirements."
          items={[
            {
              name: "Starter Package",
              description: "For individuals establishing structured wealth plans and cash flow balance.",
              price: "$30",
              period: "/month",
              features: [
                "Personalized wealth plan",
                "Monthly meeting",
                "Budget structure"
              ],
              cta: {
                text: "Select tier",
                href: "#contact-dark-form-card"
              }
            },
            {
              name: "Advanced Financial Membership",
              description: "For active investors seeking ongoing portfolio direction and quarterly audits.",
              price: "$60",
              period: "/month",
              highlighted: true,
              includesPrevious: true,
              features: [
                "Everything in Starter Package",
                "Monthly financial reports",
                "Priority communication ",
                "Comprehensive risk advisory"
              ],
              cta: {
                text: "Select tier",
                href: "#contact-dark-form-card"
              }
            },
            {
              name: "Small Business Membership",
              description: "For high-net-worth clients requiring comprehensive wealth strategy.",
              price: "$90",
              period: "/Monthly",
              includesPrevious: true,
              features: [
                "Everything in Advanced",
                "Full wealth strategy planning",
                "Income and expense reports",
                "Direct advisor access"
              ],
              cta: {
                text: "Inquire now",
                href: "#contact-dark-form-card"
              }
            }
          ]}
          enterprise={{
            label: "Institutional",
            title: "Managing family offices or corporate capital?",
            description: "Bespoke fiduciary advisory and customized consulting engagements for complex portfolios.",
            cta: {
              text: "Schedule consultation",
              href: "#contact-dark-form-card"
            }
          }}
        />
      </div>

      <div id="faq-tray-accordion-1" data-webild-section="FaqTrayAccordion" data-webild-section-id="FaqTrayAccordion-1" data-section="faq-tray-accordion-1">
        <FaqTrayAccordion
          tag="Advisory FAQ"
          title="Before you work with"
          highlight="us"
          items={[
            {
              title: "What is your investment philosophy?",
              description: "We focus on a disciplined, research-driven approach designed to manage risk and deliver sustainable returns aligned with your long-term objectives."
            },
            {
              title: "How do you charge for advisory services?",
              description: "We use transparent fee structures starting at $2,500, including fixed consulting retainers and portfolio management based on assets under management."
            },
            {
              title: "Can we consult remotely or in person?",
              description: "Yes, we hold secure virtual consultations for clients across the country as well as in-person meetings at our Boston office."
            },
            {
              title: "What is the initial onboarding process?",
              description: "We begin with a comprehensive discovery consultation to evaluate your financial structure, risk profile, and wealth preservation goals."
            },
            {
              title: "How frequently are portfolios reviewed?",
              description: "We conduct formal quarterly reviews and maintain continuous monitoring to adjust your wealth plan as economic conditions evolve."
            }
          ]}
          help={{
            label: "Direct Support",
            title: "Have additional questions?",
            description: "Speak directly with our advisory team in Boston to discuss your strategy.",
            cta: {
              text: "Schedule consultation",
              href: "#contact-dark-form-card"
            },
            imageSrc: "https://img.b2bpic.net/free-photo/empowered-business-woman-office_23-2149279615.jpg",
            imageAlt: "Empowered business woman at the office"
          }}
        />
      </div>

      <div id="customers" data-webild-section="TestimonialSpotlightCarousel" data-webild-section-id="TestimonialSpotlightCarousel-1" data-section="customers">
        <TestimonialSpotlightCarousel
          tag="Client Reviews"
          title="What our clients say"
          items={[
            {
              company: "Tech Logistics",
              quote: "Wagner Financial brought clarity to our business succession and personal wealth strategy with detailed financial guidance.",
              name: "Rachel Kelly",
              role: "Founder, Tech Logistics",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-young-woman-sitting-outside-office-using-laptop_23-2147972805.jpg",
              imageAlt: "Portrait of a young woman sitting outside the office using laptop",
              stats: [
                {
                  label: "Client retention",
                  value: "98%"
                },
                {
                  label: "Assets advised",
                  value: "$2B+"
                }
              ]
            },
            {
              company: "Apex Capital",
              quote: "Direct communication, disciplined investment strategy, and complete fee transparency make Wagner Financial our trusted advisor.",
              name: "Caleb Barnes",
              role: "Managing Director",
              imageSrc: "https://img.b2bpic.net/free-photo/lifestyle-portrait-businessman_23-2148139835.jpg",
              imageAlt: "Lifestyle portrait of businessman",
              stats: [
                {
                  label: "Practice experience",
                  value: "15+ Years"
                },
                {
                  label: "Growth target",
                  value: "12%"
                }
              ]
            },
            {
              company: "Coleman Holdings",
              quote: "Their disciplined risk planning protected our corporate capital during turbulent market cycles while growing our assets.",
              name: "Leah Coleman",
              role: "Retired Partner",
              imageSrc: "https://img.b2bpic.net/free-photo/smiling-mature-business-woamn-sitting-her-workplace_171337-5902.jpg",
              imageAlt: "Smiling mature business woamn sitting at her workplace",
              stats: [
                {
                  label: "Client retention",
                  value: "98%"
                },
                {
                  label: "Assets managed",
                  value: "$2B+"
                }
              ]
            }
          ]}
        />
      </div>

      <div id="contact-dark-form-card" data-webild-section="ContactDarkFormCard" data-webild-section-id="ContactDarkFormCard-1" data-section="contact-dark-form-card">
        <ContactDarkFormCard
          title="Schedule a private consultation with our advisors"
          formTitle="Start your financial roadmap"
          fields={{
            name: "Full name",
            email: "Work email",
            company: "Company or organization",
            message: "Financial goals or inquiry"
          }}
          placeholders={{
            name: "e.g. Rachel Kelly",
            email: "hello@wagnerfinancial.com",
            company: "e.g. Acme Corporation",
            message: "Briefly describe your wealth advisory needs"
          }}
          submitText="Request consultation"
          sendingText="Sending inquiry..."
          successText="Thank you. An advisor will contact you shortly."
          errorText="Unable to send. Please email hello@wagnerfinancial.com directly."
          imageSrc="https://img.b2bpic.net/free-photo/empty-luxurious-corporate-high-end-office-designed-ceo-leader_482257-101437.jpg"
          imageAlt="Empty luxurious corporate high end office designed for a CEO or leader"
          ariaLabel="Consultation request form"
        />
      </div>
    </>
  );
}
