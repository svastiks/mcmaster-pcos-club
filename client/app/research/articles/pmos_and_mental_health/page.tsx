import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"

export default function PmosAndMentalHealthPage() {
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
            PMOS and Mental Health: Understanding the Link Between Hormones, Depression, and Anxiety
          </h1>
          <p className="text-center text-gray-600 mb-12 text-lg">
            By: Saina Guity Payma
          </p>

          <div className="prose prose-lg max-w-none">
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">What Is PMOS?</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Polyendocrine Metabolic Ovarian Syndrome (PMOS), previously known as Polycystic Ovary Syndrome (PCOS), is a common hormonal and metabolic condition that affects many people of reproductive age. Although it is often associated with menstrual cycles and fertility, PMOS can affect several aspects of health. People with PMOS may experience irregular periods, acne, increased facial or body hair, and difficulties regulating blood sugar. Symptoms vary from person to person, and not everyone experiences the same challenges (Mayo Clinic Staff, 2026).
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                Beyond its physical symptoms, research has found that people with PMOS are more likely to experience depression and anxiety than those without the condition (Karampela &amp; Druce, 2026; Teede et al., 2023). This raises an important question: how can a condition that affects hormones also affect mental health? Understanding this connection can help us recognize why mental well-being should be an important part of PMOS care.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">How Can Hormones Affect Mental Health?</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Hormones are chemical messengers that help different parts of the body communicate. They influence many everyday processes, including sleep, energy levels, and mood. Hormones also interact with the brain&apos;s chemical messengers, which help regulate emotions. For example, serotonin plays a role in mood regulation, while GABA helps calm brain activity. Hormones such as estrogen and progesterone can influence these systems, which may help explain why some people experience mood changes during different stages of their menstrual cycle (Cleveland Clinic, 2022).
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                Stress hormones can also affect mental well-being. When we experience stress, our bodies release cortisol, which helps us respond to challenging situations. However, ongoing stress can affect sleep, concentration, and mood. Hormones are only one part of the picture, as mental health is also shaped by genetics, life experiences, relationships, and physical health. Still, these connections help explain why hormonal conditions such as PMOS may be linked to depression and anxiety.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                Biological processes that are involved in mood regulation can be hugely affected by changes in reproductive hormones and insulin regulation. However, researchers are still studying these connections, trying to explain why depression and anxiety are more common between people with PMOS (Karampela &amp; Druce, 2026).
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">How Is PMOS Connected to Depression and Anxiety?</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Research suggests that people with PMOS experience depression and anxiety more often than people without the condition (Dybciak et al., 2022). There is no single explanation for this relationship, but both biological changes and the experience of living with PMOS may contribute. Researchers are still investigating exactly how these factors interact.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                PMOS is often associated with higher levels of androgens, a group of hormones that includes testosterone, as well as insulin resistance. Insulin helps move sugar from the blood into cells for energy, while insulin resistance means the body does not respond to insulin as effectively as it should. Researchers are studying whether these hormonal and metabolic changes may affect processes in the brain involved in mood. Although the exact mechanisms are not fully understood, these changes may be part of the connection between PMOS and mental health (Karampela &amp; Druce, 2026; Zhang et al., 2025).
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                The physical symptoms of PMOS can also affect emotional well-being. Acne, increased facial hair, and hair thinning may affect self-confidence, particularly when people feel pressure to meet society&apos;s expectations about appearance. Managing symptoms that persist despite treatment can become frustrating and emotionally tiring. Over time, these experiences may contribute to stress, anxiety, or low mood (Dewani, 2023).
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                Living with a long-term condition can bring additional challenges. Irregular periods, unpredictable symptoms, and ongoing medical appointments may create uncertainty and frustration. Some people also worry about fertility because PMOS can affect ovulation. However, having PMOS does not mean someone cannot become pregnant, and many people with the condition can conceive, sometimes with medical support (Mayo Clinic Staff, 2026). These concerns show that the relationship between PMOS and mental health involves more than hormones alone. Physical symptoms, personal experiences, and worries about the future can all play a role.
              </p>
              <figure className="mb-4">
                <img
                  src="/articles/pmos_mental_health_hormones.png"
                  alt="Diagram of the uterus and ovaries with arrows to estrogen, insulin and testosterone"
                  className="w-full h-auto"
                />
                <figcaption className="text-sm text-gray-600 mt-2">
                  <strong>Figure 1:</strong> PCOS is a hormonal and metabolic disorder that can affect reproductive health. The hormonal cycle can be impacted by PMOS. Estrogen, Insulin and Testosterone levels can change, affecting both physical and mental health in individuals with PMOS.
                </figcaption>
              </figure>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">What Can Help?</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Because PMOS can affect both physical and mental health, treatment should consider both. Healthcare providers can ask about mood, anxiety, sleep, and stress during routine appointments to help identify people who may benefit from additional support. Recognizing mental health concerns early can make it easier to access appropriate care.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                However, being diagnosed with depression or anxiety does not necessarily mean that one would get the necessary assistance. While screening is crucial in PMOS care, what happens after the test is different among various healthcare providers. The 2023 International Evidence-Based Guideline for PCOS suggests the use of the following steps when it comes to screening and addressing depression and anxiety: screening, then conducting a follow-up test, treatment, or referral depending on the case (Teede et al., 2023). A more pro-active approach can include primary care providers doing regular testing on one&apos;s mental health, as well as a discussion of related issues and proper treatment.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                For people experiencing depression or anxiety, treatments such as cognitive behavioural therapy (CBT) can help them manage distress and develop strategies for dealing with difficult thoughts and emotions (Khan, 2026). Medication may also be appropriate for some individuals. At the same time, managing physical symptoms can improve quality of life. Depending on a person&apos;s needs, treatment may include medication to regulate menstrual cycles, manage acne, or address insulin resistance. Regular physical activity, balanced nutrition, and adequate sleep may also support overall well-being. These approaches should complement, rather than replace, professional mental health care when it is needed (Teede et al., 2023).
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                A whole-person approach is important because everyone&apos;s experience with PMOS is different. Treatment should reflect each person&apos;s symptoms, concerns, and priorities rather than focusing only on hormone levels or physical changes. Supportive healthcare professionals, reliable information, and understanding from friends and family can also help people feel less alone while managing the condition.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Conclusion</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                PMOS affects more than reproductive health. Its hormonal and metabolic changes, physical symptoms, and the stress of living with a long-term condition may all contribute to an increased risk of depression and anxiety. Although researchers are still working to understand exactly how these factors are connected, the evidence highlights the importance of considering mental health alongside physical symptoms. By combining appropriate medical treatment with mental health support, healthcare providers can take a more complete approach to caring for people with PMOS.
              </p>
            </section>

            <section className="mt-12 pt-8 border-t border-gray-200">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">References</h2>
              <ul className="space-y-3 text-gray-700">
                <li>
                  Cleveland Clinic. (2022, February 2). <em>Hormones: What they are, function &amp; types</em>.{" "}
                  <a href="https://my.clevelandclinic.org/health/articles/22464-hormones" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline break-words">
                    https://my.clevelandclinic.org/health/articles/22464-hormones
                  </a>
                </li>
                <li>
                  de Souza, H. F. (2026, June 18). <em>PMOS rethink reframes a common hormone disorder as a whole-body disease</em>. News-Medical.{" "}
                  <a href="https://www.news-medical.net/news/20260618/PMOS-rethink-reframes-a-common-hormone-disorder-as-a-whole-body-disease.aspx" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline break-words">
                    https://www.news-medical.net/news/20260618/PMOS-rethink-reframes-a-common-hormone-disorder-as-a-whole-body-disease.aspx
                  </a>
                </li>
                <li>
                  Dewani, D. (2023, December 30). <em>The Invisible Struggle: The Psychosocial Aspects of Polycystic Ovary Syndrome</em>. PMC.{" "}
                  <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10823298/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline break-words">
                    https://pmc.ncbi.nlm.nih.gov/articles/PMC10823298/
                  </a>
                </li>
                <li>
                  Dybciak, P., Humeniuk, E., Raczkiewicz, D., Krakowiak, J., Wdowiak, A., &amp; Bojar, I. (2022). Anxiety and depression in women with polycystic ovary syndrome. <em>Medicina, 58</em>(7), 942.{" "}
                  <a href="https://doi.org/10.3390/medicina58070942" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline break-words">
                    https://doi.org/10.3390/medicina58070942
                  </a>
                </li>
                <li>
                  Karampela, A. I., &amp; Druce, M. (2026, March 15). <em>The Relationship Between Polycystic Ovary Syndrome (PCOS) and Depression</em>. Wiley Online Library.{" "}
                  <a href="https://onlinelibrary.wiley.com/doi/full/10.1111/cen.70124" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline break-words">
                    https://onlinelibrary.wiley.com/doi/full/10.1111/cen.70124
                  </a>
                </li>
                <li>
                  Khan, R. (2026, August 13). <em>PMOS and mental health: the impact beyond physical symptoms</em>. Counselling Directory.{" "}
                  <a href="https://www.counselling-directory.org.uk/articles/pmos-and-mental-health-the-impact-beyond-physical-symptoms" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline break-words">
                    https://www.counselling-directory.org.uk/articles/pmos-and-mental-health-the-impact-beyond-physical-symptoms
                  </a>
                </li>
                <li>
                  Mayo Clinic Staff. (2026, May 20). <em>Polyendocrine metabolic ovarian syndrome (PMOS) - Symptoms and causes</em>. Mayo Clinic.{" "}
                  <a href="https://www.mayoclinic.org/diseases-conditions/pcos/symptoms-causes/syc-20353439" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline break-words">
                    https://www.mayoclinic.org/diseases-conditions/pcos/symptoms-causes/syc-20353439
                  </a>
                </li>
                <li>
                  Nonacs, R. (2018, March 7). <em>Are Mood and Anxiety Disorders More Common in Women with Polycystic Ovarian Syndrome?</em> MGH Center for Women&apos;s Mental Health.{" "}
                  <a href="https://womensmentalhealth.org/posts/are-mood-and-anxiety-disorders-more-common-in-women-with-polycystic-ovarian-syndrome/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline break-words">
                    https://womensmentalhealth.org/posts/are-mood-and-anxiety-disorders-more-common-in-women-with-polycystic-ovarian-syndrome/
                  </a>
                </li>
                <li>
                  Nonacs, R. (2026, September 22). <em>Beyond Reproductive Health: The Psychiatric Burden of Polyendocrine Metabolic Ovarian Syndrome (PMOS or PCOS)</em>. MGH Center for Women&apos;s Mental Health.{" "}
                  <a href="https://womensmentalhealth.org/posts/pcos-pmos-depression-anxiety/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline break-words">
                    https://womensmentalhealth.org/posts/pcos-pmos-depression-anxiety/
                  </a>
                </li>
                <li>
                  Teede, H. J., Thien Tay, C., Laven, J. J. E., Dokras, A., Moran, L. J., Piltonen, T. T., Costello, M. F., Bolvin, J., Redman, L. M., Boyle, J. A., Norman, R. J., Mousa, A., &amp; Joham, A. E. (2023, August 15). <em>Recommendations From the 2023 International Evidence-based Guideline for the Assessment and Management of Polycystic Ovary Syndrome</em>. Oxford Academic.{" "}
                  <a href="https://academic.oup.com/jcem/article/108/10/2447/7242360" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline break-words">
                    https://academic.oup.com/jcem/article/108/10/2447/7242360
                  </a>
                </li>
                <li>
                  Zhang, Q., Yang, Z., Ou, X., Zhang, M., Qin, X., &amp; Wu, G. (2025, January 22). <em>The role of immunity in insulin resistance in patients with polycystic ovary syndrome</em>. PubMed.{" "}
                  <a href="https://pubmed.ncbi.nlm.nih.gov/39911236/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline break-words">
                    https://pubmed.ncbi.nlm.nih.gov/39911236/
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
