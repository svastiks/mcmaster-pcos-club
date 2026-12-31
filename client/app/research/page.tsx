import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

type Article = {
  slug: string
  title: string
  author?: string
  date: string
}

// Newest first. date is the month the article was added to the site.
// Articles sharing the newest date get the "Latest" tag.
const articles: Article[] = [
  {
    slug: "pmos_and_mental_health",
    title: "PMOS and Mental Health: Understanding the Link Between Hormones, Depression, and Anxiety",
    author: "Saina Guity Payma",
    date: "Dec 2026",
  },
  {
    slug: "pcos_to_pmos_name_change",
    title: "PCOS is now called PMOS: Why did the name change?",
    author: "Sofia R.M. Jacome",
    date: "Dec 2026",
  },
  {
    slug: "future_of_pmos",
    title: "The Future of PMOS: What Hope is There?",
    author: "Sofia R.M. Jacome",
    date: "Jul 2026",
  },
  {
    slug: "women_making_change_in_pmos_research",
    title: "Women Making a Change in PMOS Research",
    author: "Noelle F. Di Perna",
    date: "Jul 2026",
  },
  {
    slug: "cyclic_progesterone_spironolactone",
    title: "Breaking Down Current Research: Cyclic Progesterone and Spironolactone Treatment for Polyendocrine Metabolic Ovarian Syndrome — A Feasibility Study by Kaitlin Nelson (MSc)",
    author: "Sofia R.M. Jacome",
    date: "Jan 2026",
  },
  {
    slug: "pharmacological_management",
    title: "Pharmacological Management of Symptoms Associated with Polyendocrine Metabolic Ovarian Syndrome",
    author: "Noelle F. Di Perna",
    date: "Jan 2026",
  },
  {
    slug: "role_of_hormones",
    title: "The Role of Hormones in Polyendocrine Metabolic Ovarian Syndrome (PMOS)",
    author: "Sofia R.M. Jacome",
    date: "Nov 2025",
  },
  {
    slug: "long_term_health_effects",
    title: "Long-Term Health Effects Associated with Polyendocrine Metabolic Ovarian Syndrome (PMOS)",
    author: "Noelle F. Di Perna",
    date: "Nov 2025",
  },
]

export default function ResearchPage() {
  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            PMOS Research Hub
          </h1>
        </div>

        {/* Member Articles Section */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Member Articles
          </h2>
          <div className="space-y-4">
            {articles.map((article) => (
              <Link
                key={article.slug}
                href={`/research/articles/${article.slug}`}
                className="block p-4 border border-gray-200 rounded-lg hover:bg-gray-50 hover:border-gray-300 transition-colors"
              >
                <h3 className="text-lg font-semibold text-gray-900 mb-1">
                  {article.title}
                  {article.author && ` — by ${article.author}`}
                  {article.date === articles[0].date && (
                    <Badge className="ml-2 align-middle">Latest</Badge>
                  )}
                </h3>
                <p className="text-sm text-gray-500">{article.date}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* FAQ Section */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Frequently Asked Questions
          </h2>
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger>How is PMOS diagnosed?</AccordionTrigger>
              <AccordionContent>
                PMOS is typically diagnosed using the Rotterdam criteria, which
                require at least 2 of the following 3: irregular ovulation,
                clinical or biochemical signs of hyperandrogenism, and
                polycystic ovaries on ultrasound.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2">
              <AccordionTrigger>Can PMOS be cured?</AccordionTrigger>
              <AccordionContent>
                While there is no definitive cure for PMOS, symptoms can be
                managed through lifestyle changes, medications, and hormonal
                treatments. Many people with PMOS live healthy, fulfilling
                lives.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3">
              <AccordionTrigger>Does PMOS affect fertility?</AccordionTrigger>
              <AccordionContent>
                PMOS can affect fertility by disrupting ovulation, but many
                people with PMOS can conceive naturally or with fertility
                treatments when working with healthcare providers.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-4">
              <AccordionTrigger>
                What lifestyle changes can help with PMOS?
              </AccordionTrigger>
              <AccordionContent>
                Regular exercise, balanced nutrition (especially supporting
                insulin sensitivity), stress management, and maintaining a
                healthy weight can help manage PMOS symptoms.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </section>
      </div>
    </div>
  )
}