import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"

export default function PcosToPmosNameChangePage() {
  return (
    <div className="min-h-screen py-12 bg-gray-50">
      <div className="container mx-auto px-4 max-w-4xl">
        <Button asChild variant="ghost" className="mb-6">
          <Link href="/research">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Research Hub
          </Link>
        </Button>

        <article className="bg-white rounded-lg shadow-lg p-8 md:p-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-2 text-center">
            PCOS is now called PMOS: Why did the name change?
          </h1>
          <p className="text-center text-gray-600 mb-12 text-lg">
            By: Sofia R.M. Jacome
          </p>

          <div className="prose prose-lg max-w-none">
            <section className="mb-8">
              <p className="text-gray-700 leading-relaxed mb-4">
                You may have heard that PCOS is now called PMOS, and you might have questions about why the name change occurred, what it means for those with the diagnosis, and why this matters today. This name change took years of research, surveys, workshops, and conferences. The change was not the decision of one person, but was instead a collaborative effort between stakeholders, patient organizations, healthcare providers, and patients with lived experiences (ASRM, 2026). Many individuals advocated for the name change, and the new name was chosen with specific intentions. This article aims to highlight the new name change and how this impacts patients today.
              </p>
              <figure className="mb-4">
                <img
                  src="/articles/pcos_to_pmos_name_change_timeline.png"
                  alt="Flowchart of the steps that led to renaming PCOS to PMOS, ending in the 2024 proposed consensus process"
                  className="w-full h-auto"
                />
                <figcaption className="text-sm text-gray-600 mt-2">
                  Figure 1. The journey to a name change for PCOS. Adapted from the background, context, and steps employed for the name change by the Androgen excess and PCOS society (AEPCOS). Figure adapted from Teede et al.
                </figcaption>
              </figure>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">What does PMOS mean?</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                PMOS stands for polyendocrine metabolic ovarian syndrome. “Poly” comes from a Greek word for “many,” endocrine refers to the endocrine system, which creates and regulates hormones. “Metabolic” refers to the chemical reactions that occur within our bodies to break down food into energy and build body tissues. “Ovarian” refers to the ovaries, which contain eggs required for human reproduction. “Syndrome” is a word used to describe conditions where symptoms are different in each individual, meaning no two patients will present the exact same way.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Ovarian Cysts: A misnaming?</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                PCOS stood for <strong>polycystic ovarian syndrome.</strong> Although it was part of the name, no case of PCOS actually involved ovarian cysts as a result of the condition. This name arose from a misunderstanding of small, antral follicles (Piltonen et al., 2026). Follicles are normal, fluid-filled sacs that develop during the first half of the menstrual cycle, with the purpose of releasing an egg during ovulation (Lew, 2018). Normally, many follicles grow, but only one releases an egg, but an ovarian cyst is a follicle that continues to grow past the normal timing of ovulation (Mayo Clinic Staff, 2025). In PCOS/PMOS, one of the criteria for diagnoses is having “polycystic morphology,” which is better described as a <em>multifollicular ovary</em>, meaning that the ovary contains multiple follicles, at a number that is greater than average (Piltonen et al., 2026). For some with PMOS, twice the number of follicles are developed than what is considered normal, which can be identified by tests and is then used for diagnosis (Cox &amp; Takov, 2025). It is important to stress that the PMOS does not cause or involve ovarian cysts, and having both PMOS and ovarian cysts does not mean one caused the other. In fact, some studies have demonstrated that PCOS/PMOS does not increase someone’s chance of developing ovarian cysts (Piltonen et al., 2026). Ultimately, the mention of ovarian cysts as a part of the name was misleading and did not represent the disease well, contributing to the name change (Piltonen et al., 2026).
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Whole Body Condition and Genetic Factors</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                PMOS is not a “new” condition. In fact, when we look at the genes associated with PMOS, we can see overlap between different versions of genes (called alleles) seen in both European and Chinese populations (Witchel et al., 2022). These genes affect different processes that are affected in PMOS, such as genes related to insulin resistance and steroid hormone production (Shukla et al., 2025). This suggests that PMOS is old enough to have emerged from a common ancestor for these two populations. If PMOS was a more modern condition, it is more likely that we would see different alleles, or versions of genes, in different populations (Witchel et al., 2022).
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                The reason we sometimes perceive PMOS as “new” is because scientists and doctors historically did not have the information or technology needed to understand the condition. Doctors throughout history could observe certain symptoms, such as amenorrhea (lack of periods) or hirsutism (male-pattern hair growth), but could not detect the hormonal and metabolic changes associated with the condition (Witchel et al., 2022). As our scientific knowledge has grown, our understanding of the condition has changed, and this is reflected in the name change. We now have the knowledge to recognize how PMOS affects more than just reproductive functions, but it also affects metabolism, insulin resistance, cardiac health, and more (Teede et al., 2025). A 2025 study suggested that calling the condition “PCOS” took focus away from the metabolic features of the condition, with more than 20% of patients or health care professionals not recognizing the links between PMOS and serious conditions like non-alcoholic fatty liver disease, pregnancy complications, and cardiovascular disease (Teede et al., 2025). Changing the name to PMOS instead focuses on the associated metabolic and endocrine (hormonal) implications, viewing it as a body-wide condition affecting different systems (Teede et al., 2025). The hope is that this change will increase awareness on the different ways PMOS can impact health, to guide healthcare professionals and individuals with PMOS into making the best treatment and lifestyle choices possible.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                Additionally, PMOS has a genetic component, meaning that parents with genes associated with PMOS can pass it down to their children, male or female. Males can inherit what current research is calling “male-equivalent polycystic ovarian syndrome,” associated with early-onset androgenic alopecia, defined as early hair loss due to high androgen levels (Di Guardo et al., 2020). These cases are often occurring with patients having mothers with PMOS, which supports the way that we think of PMOS as a genetic condition that can be passed down to children. Those with this proposed male-equivalent polycystic ovarian syndrome have similar hormonal imbalances to those seen in PMOS, like increased androgens and decreased sex hormone-binding globulin (SHBG). Low SHBG is involved in insulin resistance in both conditions, and as such, this can increase the metabolic dysfunction in these males, including Type II diabetes, hyperglycemia (high blood sugar), obesity, and cardiovascular disease (Di Guardo et al., 2020). Changing our perception of PMOS from a “female reproductive disorder” helps us to better acknowledge how the genetic factors behind PMOS also affect males, and allows us to create screening, treatments, and monitoring to prevent adverse outcomes in males with these risk factors.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Conclusion</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                The decision to change PCOS to PMOS was intentional, driven by collaboration between those with lived experiences, healthcare providers, and organizations. The change better reflects the condition symptoms and features, acknowledging how the condition involves the whole-body in order to increase awareness for adverse health outcomes like heart disease in PMOS for both males and females with genetic risk factors. Additionally, understanding these metabolic implications, not just reproductive ones, can better guide decisions made by health care professionals and patients, to make the lifestyle changes and select the treatments that will best support the patient and their health.
              </p>
            </section>

            <section className="mt-12 pt-8 border-t border-gray-200">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">References</h2>
              <ul className="space-y-3 text-gray-700">
                <li>
                  ASRM. (2026, May 27). <em>PCOS is Now PMOS: Understanding the Name Change</em>. American Society for Reproductive Medicine | ASRM.{" "}
                  <a href="https://www.asrm.org/news-and-events/asrm-news/latest-news/may-27-2026-pcos-is-now-pmos-understanding-the-name-change/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline break-words">
                    https://www.asrm.org/news-and-events/asrm-news/latest-news/may-27-2026-pcos-is-now-pmos-understanding-the-name-change/
                  </a>
                </li>
                <li>
                  Cox, E., &amp; Takov, V. (2025, January). <em>Embryology, Ovarian Follicle Development</em>. NCBI Books.{" "}
                  <a href="https://pubmed.ncbi.nlm.nih.gov/30335333/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline break-words">
                    https://pubmed.ncbi.nlm.nih.gov/30335333/
                  </a>
                </li>
                <li>
                  Di Guardo, F., Ciotta, L., Monteleone, M., &amp; Palumbo, M. (2020). Male equivalent Polycystic ovarian syndrome: hormonal, metabolic, and clinical aspects. <em>PubMed Central</em>, <em>14</em>(2), 79–83.{" "}
                  <a href="https://doi.org/10.22074/ijfs.2020.6092" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline break-words">
                    https://doi.org/10.22074/ijfs.2020.6092
                  </a>
                </li>
                <li>
                  Lew, R. (2018). Natural history of ovarian function including assessment of ovarian reserve and premature ovarian failure. <em>Best Practice &amp; Research Clinical Obstetrics &amp; Gynaecology</em>, <em>55</em>, 2–13.{" "}
                  <a href="https://doi.org/10.1016/j.bpobgyn.2018.05.005" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline break-words">
                    https://doi.org/10.1016/j.bpobgyn.2018.05.005
                  </a>
                </li>
                <li>
                  Mayo Clinic Staff. (2025, December 23). <em>Ovarian Cysts: Symptoms and Causes</em>. Mayo Clinic.
                </li>
                <li>
                  Piltonen, T. T., Kuusiniemi, E., &amp; Teede, H. (2026). Ovarian cysts in polycystic ovary syndrome. <em>JAMA Internal Medicine</em>, <em>186</em>(8), 1041.{" "}
                  <a href="https://doi.org/10.1001/jamainternmed.2026.1370" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline break-words">
                    https://doi.org/10.1001/jamainternmed.2026.1370
                  </a>
                </li>
                <li>
                  Shukla, A., Rasquin, L. I., &amp; Anastasopoulou, Catherine. (2025, July 7). <em>Polyendocrine Metabolic Ovarian Syndrome</em>. NCBI Books.{" "}
                  <a href="https://www.ncbi.nlm.nih.gov/books/NBK459251/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline break-words">
                    https://www.ncbi.nlm.nih.gov/books/NBK459251/
                  </a>
                </li>
                <li>
                  Teede, H. J., Moran, L. J., Morman, R., Gibson, M., Dokras, A., Berry, L., Laven, J. S., Joham, A., Piltonen, T. T., Costello, M. F., Norman, R. J., &amp; Khomami, M. B. (2025). Polycystic ovary syndrome perspectives from patients and health professionals on clinical features, current name, and renaming: a longitudinal international online survey. <em>EClinicalMedicine</em>, <em>84</em>, 103287.{" "}
                  <a href="https://doi.org/10.1016/j.eclinm.2025.103287" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline break-words">
                    https://doi.org/10.1016/j.eclinm.2025.103287
                  </a>
                </li>
                <li>
                  Witchel, S. F., Azziz, R., &amp; Oberfield, S. E. (2022). History of polycystic ovary syndrome, premature adrenarche, and hyperandrogenism in Pediatric endocrinology. <em>Hormone Research in Paediatrics</em>, <em>95</em>(6), 557–567.{" "}
                  <a href="https://doi.org/10.1159/000526722" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline break-words">
                    https://doi.org/10.1159/000526722
                  </a>
                </li>
              </ul>
            </section>
          </div>
        </article>
      </div>
    </div>
  )
}
