"""
Word docs for organic prototype pages, same pattern as the paid landing docs.
Copy is the text currently on the prototype, in reading order.

Called from generate_content_docs.py main(). Does not replace that file.
"""

import os

from generate_content_docs import (
    OUTPUT_DIR,
    bullet,
    copy,
    faq_block,
    label,
    section,
    setup_doc,
    source,
    testimonial_block,
    write_footer,
    write_sticky,
)


def program_finder_note(doc, heading):
    section(doc, heading)
    copy(
        doc,
        "On-page program list (search, area filter, expandable details) uses the shared catalog.",
    )
    copy(
        doc,
        "Full accordion copy — description, focus areas, credits, careers, sample courses — is in program-finder-content.docx. Do not duplicate it here.",
        italic=True,
        size=9.5,
    )


def video_stories(doc, items, heading="In Their Own Words"):
    section(doc, "Student Stories")
    copy(doc, "Student Experience", italic=True, size=9.5)
    copy(doc, heading, bold=True, size=12)
    copy(doc, "Our students are tenacious and inspiring.")
    for item in items:
        testimonial_block(doc, item["tag"], item["name"], item["credential"], item["quote"])
        copy(doc, f"Video: youtube.com/watch?v={item['youtubeId']}", italic=True, size=9)


def accreditation(doc):
    section(doc, "Accreditation That Employers Trust")
    copy(
        doc,
        "UAGC holds regional accreditation from WSCUC — one of the most respected accrediting bodies in the United States. Your degree meets the same rigorous standards that employers evaluate when hiring, promoting, and approving tuition reimbursement.",
    )
    source(doc, "uagc.edu/about/accreditation — no peer university names", status="verified")
    label(doc, "Institutional Accreditation")
    copy(doc, "WASC Senior College and University Commission", bold=True)
    copy(
        doc,
        "WSCUC is one of the most respected regional accrediting bodies in the United States, ensuring rigorous standards for academic quality, student learning, and institutional integrity.",
    )
    copy(
        doc,
        "WSCUC Standards of Excellence: Rigorous Academic Standards · Student Learning Outcomes · Institutional Integrity · Continuous Improvement · Quality Assurance",
    )
    label(doc, "Programmatic Accreditations")
    bullet(doc, "International Accreditation Council for Business Education — MBA, Business Administration, Accounting, Management", bold_prefix="IACBE — Business Programs — ")
    bullet(doc, "Commission on Collegiate Nursing Education — BSN, MSN, RN-to-BSN", bold_prefix="CCNE — Nursing Programs — ")
    bullet(doc, "Commission on Accreditation for Health Informatics and Information Management Education — MS Health Informatics", bold_prefix="CAHIIM — Health Informatics — ")
    source(
        doc,
        "List only on programs that hold each accreditation. uagc.edu/about/accreditation",
        status="verified",
        indent_cm=0.3,
    )
    bullet(doc, "98,000+ employers on Handshake")
    source(doc, "Handshake employer network — confirm current count with Career Services", status="unverified", indent_cm=0.3)
    bullet(doc, "1,500+ employer partners")
    source(doc, "uagc.edu/partnerships/organizations", status="verified", indent_cm=0.3)
    bullet(doc, "Lifetime career services for all graduates and alumni")
    source(doc, "Career services pages — confirm “lifetime” wording with Career Services", status="derived", indent_cm=0.3)
    copy(doc, "Part of the University of Arizona — a public R1 research institution with 150+ years of academic excellence. Same commitment to quality, built for online learners.")
    source(
        doc,
        "Attribute R1 and 150+ years to the University of Arizona, not UAGC. Affiliation page.",
        status="derived",
        prefer="Part of the University of Arizona — a public R1 research institution. UAGC is separately accredited and built for online learners.",
    )
    copy(doc, "Learn more about our accreditations → https://www.uagc.edu/about/accreditations")


def ways_to_save(doc):
    section(doc, "Ways to Save")
    copy(doc, "86%", bold=True, size=14)
    copy(doc, "of UAGC students receive financial aid")
    copy(doc, "Qualifier on the lead stat: 2023–2024 IPEDS Student Financial Aid Survey", italic=True, size=9)
    source(
        doc,
        "Matches the approved paid tuition module. The 86% line is the headline; the FAFSA card uses 94% with the IPEDS qualifier.",
        status="verified",
    )

    cards = [
        (
            "Federal Financial Aid & Grants",
            "94% receive aid",
            "Grants and low-interest loans — most students qualify",
            [
                "File the FAFSA (~30 min) to unlock Pell Grants up to $7,395/year — no repayment required.",
                "31% of UAGC undergrads receive Pell Grants; 36% use federal loans at low fixed rates.",
                "Grants and scholarships are always applied before loans.",
            ],
            "Same card as the approved paid tuition module. Qualifier: 2023–2024 IPEDS Student Financial Aid Survey.",
            "verified",
            None,
        ),
        (
            "Military & Veteran Benefits",
            "$250/credit",
            "Reduced tuition and waived fees for service members",
            [
                "Liberty Grant: $250/credit undergrad, $350/credit master's — plus waived tech, materials, and graduation fees.",
                "Patriot Grant: $450/credit for veterans, spouses, and dependents.",
                "Accepts GI Bill, Tuition Assistance, MyCAA, and Yellow Ribbon benefits.",
            ],
            "Same card as the approved paid tuition module. $250 is the Liberty Grant, not Tuition Assistance.",
            "verified",
            None,
        ),
        (
            "Employer Tuition Programs",
            "1,500+ partners",
            "Many employers will pay part or all of your tuition — we'll help you find out.",
            [
                "Partners include T-Mobile, Walgreens, USPS, Edward Jones, J.B. Hunt, and more",
                "Many partners offer full tuition reimbursement — some students pay $0 out of pocket",
                "Ask HR or a UAGC advisor if your employer participates, even if not listed.",
                "Community organizations and workforce boards can also connect their participants to these benefits",
            ],
            "1,500+ partners verified. Named employers and “$0 out of pocket” need Partnerships confirmation before publish.",
            "derived",
            None,
        ),
        (
            "UAGC Scholarships",
            "$0 to repay",
            "Free money you never pay back",
            [
                "Every UAGC student gets access to a platform matching you with external scholarship opportunities.",
                "Search databases like StudentAid.gov, Fastweb, and Scholarship America — thousands of awards.",
                "Legitimate scholarships never charge an application fee or guarantee awards.",
            ],
            "Same card as the approved paid tuition module.",
            "verified",
            None,
        ),
        (
            "Transfer Credits Save Money",
            "41.5 avg credits",
            "Bring credits you've already earned",
            [
                "No cap on approved bachelor's transfer credits from any regionally accredited institution.",
                "Academic partnerships (Maricopa, Dallas College, Phi Theta Kappa) offer up to $4,950/year in savings.",
                "Request a free unofficial pre-evaluation before you enroll.",
            ],
            "Same card as the approved paid tuition module.",
            "verified",
            None,
        ),
        (
            "$0 to Get Started",
            "$0 application fee",
            "No application fee, no entrance exams, no surprise costs upfront.",
            [
                "$0 application fee — explore your options without financial risk",
                "No SAT, ACT, GRE, or GMAT required",
                "Flexible payment plans available for any out-of-pocket costs",
            ],
            "uagc.edu/admission — $0 to apply; no standardized tests.",
            "verified",
            None,
        ),
    ]
    for title, stat, summary, details, where, status, prefer in cards:
        label(doc, title)
        copy(doc, stat, bold=True)
        copy(doc, summary)
        for line in details:
            bullet(doc, line)
        source(doc, where, status=status, prefer=prefer, indent_cm=0.3)


def interest_areas(doc, heading, subheading, areas, discovery_heading):
    section(doc, heading)
    copy(doc, subheading)
    for name, count in areas:
        bullet(doc, f"{count} Degree Programs", bold_prefix=f"{name} — ")
    source(
        doc,
        "Counts should match the live area pages. Confirm before publish if the catalog changes.",
        status="derived",
        indent_cm=0.3,
    )
    label(doc, "Discovery card")
    copy(doc, "Program Discovery", italic=True, size=9.5)
    copy(doc, discovery_heading, bold=True)
    copy(doc, "Find Your Degree")


def blog_posts(doc, heading, subheading):
    section(doc, heading)
    copy(doc, subheading)
    copy(doc, "View All Articles → https://www.uagc.edu/blog")
    posts = [
        ("Industry Insights", "Jun 4, 2026", "How to Use AI Without Letting It Do the Thinking for You",
         "Faculty member Nathan Pritts on using AI as a tool while keeping learning rooted in your own thinking."),
        ("Military", "Jun 2, 2026", "Celebrating the United States Army's Birthday",
         "Honoring Army heritage and the service members pursuing their degrees at UAGC."),
        ("Student Lifestyle and Success", "May 29, 2026", "UAGC Student Simona Thomas Redefines What It Means to Live Simply",
         "How one UAGC student balances education, family, and a commitment to living with purpose."),
    ]
    for category, date, title, description in posts:
        label(doc, title)
        copy(doc, f"{category} · {date}", italic=True, size=9.5)
        copy(doc, description)
    source(doc, "Live uagc.edu/blog featured posts captured June 2026. Refresh titles and dates when the blog rotates.", status="verified")


HOME_VIDEOS = [
    {
        "tag": "Veteran & Actor",
        "name": 'Vincent "Rocco" Vargas',
        "credential": "BA in Social and Criminal Justice, 2023",
        "quote": "UAGC gave me the structure I needed to balance acting, advocacy, and finishing my degree.",
        "youtubeId": "0VMp3-mmD9I",
    },
    {
        "tag": "Career Advancer",
        "name": "Jessica Smith",
        "credential": "Master of Arts in Psychology, 2023",
        "quote": "I wanted to go further in my career — UAGC made the master's feel achievable.",
        "youtubeId": "sM_7isP33Os",
    },
    {
        "tag": "First-Generation Graduate",
        "name": "Wendy Bosquez",
        "credential": "BA in Communication Studies, 2024",
        "quote": "Being the first in my family to graduate — that moment changed everything.",
        "youtubeId": "jTqRNXIkg38",
    },
]

HUB_VIDEOS = [
    {**HOME_VIDEOS[0], "tag": "Military Veteran"},
    {**HOME_VIDEOS[1], "tag": "Working Parent"},
    {**HOME_VIDEOS[2], "tag": "Career Changer"},
]

AREAS = [
    ("Business", 19),
    ("Criminal Justice", 3),
    ("Education", 13),
    ("Health Care", 7),
    ("Information Technology", 6),
    ("Liberal Arts", 4),
    ("Social & Behavioral Sciences", 6),
]


def generate_organic_homepage():
    doc = setup_doc(
        "Organic Homepage — Page Content",
        "/organic/homepage  (legacy /organic/homepage-v2 redirects here)",
    )
    copy(
        doc,
        "There is one homepage. The old homepage-v2 address only redirects. Program accordion copy is in program-finder-content.docx.",
        italic=True,
        size=9.5,
    )

    section(doc, "Header")
    copy(doc, "University of Arizona Global Campus")
    copy(doc, "Request Info  ·  Apply Now")
    copy(doc, "Utility nav keeps Military and Partnerships menus.")

    section(doc, "Hero")
    copy(doc, "University of Arizona Global Campus", italic=True, size=9.5)
    copy(doc, "Finish Your Degree", bold=True, size=14)
    copy(doc, "On Your Schedule", bold=True, size=14)
    copy(
        doc,
        "Online programs built for working adults — flexible courses, generous transfer credit, and dedicated support from enrollment through graduation.",
    )
    label(doc, "Trust pills")
    bullet(doc, "$485/credit")
    source(
        doc,
        "Matches the approved paid landing pill: undergraduate $485/credit.",
        status="verified",
        indent_cm=0.3,
    )
    bullet(doc, "5-Week Courses")
    source(doc, "Catalog: undergrad courses typically 5 weeks; many graduate courses are 6 weeks", status="verified", indent_cm=0.3)
    bullet(doc, "WSCUC Accredited")
    source(doc, "uagc.edu/about/accreditation", status="verified", indent_cm=0.3)
    bullet(doc, "$0 to Apply")
    source(doc, "uagc.edu/admission/new-students", status="verified", indent_cm=0.3)

    section(doc, "At a Glance")
    stats = [
        ("50+", "Online degree programs", "uagc.edu homepage — “over 50” degree programs", "verified", None),
        ("100%", "Online coursework", "uagc.edu/consumer-information — 100% online", "verified", None),
        ("95,000+", "Alumni worldwide", "Confirm current alumni count with IR before publish", "unverified", None),
        ("86%", "Receive financial aid", "Matches the approved paid landing headline.", "verified", None),
        ("1:1", "Student support", "Advisor model, not a published 1:1 statistic", "derived", "Dedicated enrollment and academic advisors"),
    ]
    for value, text, where, status, prefer in stats:
        bullet(doc, text, bold_prefix=f"{value} — ")
        source(doc, where, status=status, prefer=prefer, indent_cm=0.3)

    section(doc, "Section Navigation")
    copy(doc, "At a Glance · Why UAGC · Stories · Your Path · Programs · Tuition · Request Info")

    section(doc, "Why UAGC")
    copy(doc, "Online Programs Designed to Help You Move Forward", bold=True, size=12)
    copy(doc, "At UAGC, you'll find a quality educational experience built around your career goals, your schedule, and your life.")
    copy(doc, "“I needed a university that understood my life outside the classroom and helped me keep moving forward.” — UAGC Graduate", italic=True)
    source(doc, "Unattributed quote. Needs Comms approval if presented as a real graduate.", status="illustrative")
    bullet(doc, "Max transfer credits accepted", bold_prefix="75% — ")
    source(doc, "Matches the approved paid value-prop card: up to 75%.", status="verified", indent_cm=0.3)
    bullet(doc, "Course terms — faster progress", bold_prefix="5–6 wk — ")
    source(doc, "Catalog course length", status="verified", indent_cm=0.3)
    bullet(doc, "Application fee", bold_prefix="$0 — ")
    source(doc, "uagc.edu/admission/new-students", status="verified", indent_cm=0.3)
    label(doc, "No Standardized Testing Required")
    copy(doc, "No GRE, GMAT, SAT, or ACT for undergraduate or graduate programs. Your experience matters more.")
    source(doc, "uagc.edu/admission", status="verified")
    label(doc, "Generous Transfer Credit Policy")
    copy(doc, "Transfer approved college credits — including military training, certifications, and prior learning — toward your bachelor's. An advisor reviews your transcripts for free.")
    source(doc, "Matches the approved paid value-prop card.", status="verified")
    label(doc, "Dedicated 1:1 Student Support")
    copy(doc, "From enrollment through graduation, your advisor stays with you. The experience is online — the support is personal.")
    source(doc, "Advisor support model. Not a published 1:1 statistic.", status="derived")

    video_stories(doc, HOME_VIDEOS)

    section(doc, "Find the Path That Fits You")
    copy(doc, "Explore paths built for where you are now.")
    paths = [
        ("Working Adults", "In-demand skills on a schedule that works around your life."),
        ("Military & Veterans", "Education benefits and flexible scheduling for those who serve."),
        ("Transfer Students", "Your credits count — free evaluation before you apply."),
        ("Career Advancement", "Programs aligned with professional growth employers value."),
    ]
    for title, description in paths:
        label(doc, title)
        copy(doc, description)
    source(doc, "Free unofficial credit evaluation — uagc.edu/admission/traditional", status="verified")

    accreditation(doc)
    program_finder_note(doc, "Find the Right Program")

    section(doc, "What Could Your Degree Cost?")
    copy(doc, "Three inputs. One live estimate. An advisor confirms your final plan at no cost.")
    copy(doc, "86%", bold=True)
    copy(doc, "of students receive financial help")
    source(
        doc,
        "Matches the approved paid landing headline: 86% receive financial aid or scholarships.",
        status="verified",
    )
    copy(doc, "Pills: $0 to apply · 86% get aid · Live estimate · Advisor review")
    label(doc, "Estimator inputs")
    bullet(doc, "Associate's — $485/credit · 60 credits")
    bullet(doc, "Bachelor's — $485/credit · 120 credits")
    bullet(doc, "Master's — $625/credit · 36 credits")
    source(
        doc,
        "Matches the approved paid pricing tiers: undergraduate $485/credit, graduate $625/credit.",
        status="verified",
    )
    copy(doc, "Transfer credits: slider 0–90 (bachelor and associate) or 0–9 (master). Tip: “Drag the slider — prior learning and certs count.”")
    source(doc, "Bachelor slider max is 90 credits (75% of a 120-credit degree). Master's slider max is 9 credits.", status="verified")
    label(doc, "Ways to lower the estimate")
    bullet(doc, "Up to $2,500/yr", bold_prefix="Scholarships — ")
    bullet(doc, "Up to $5,250/yr", bold_prefix="Employer aid — ")
    bullet(doc, "Up to 100%", bold_prefix="Military — ")
    source(doc, "Illustrative reductions for the calculator. Do not publish as guaranteed savings. $5,250 tracks the common IRS educational-assistance cap, not a UAGC promise.", status="illustrative")
    copy(doc, "Military selection replaces the dollar estimate with: “Contact an Advisor — Military benefits vary — your advisor builds a free personalized estimate.”")
    copy(doc, "Button: See your next steps")
    copy(doc, "Review your estimate, then choose how to connect with an advisor.")
    copy(doc, "After the cost tool, the request form headline becomes “Confirm Your Cost Plan” and the form title becomes “Request Your Cost Plan Review.”")

    interest_areas(
        doc,
        "What Interests You?",
        "Browse by area of study, then explore programs that match your goals.",
        AREAS,
        "Not sure where to start?",
    )
    blog_posts(
        doc,
        "Latest Stories & Insights",
        "Student success stories, faculty perspectives, and practical tips for online learners — from the Forward Thinking Blog.",
    )

    section(doc, "Request Information")
    copy(doc, "Ready to Take the Next Step?", bold=True, size=12)
    copy(doc, "Request information today and get paired with an enrollment advisor.")
    bullet(doc, "No obligation")
    bullet(doc, "Response within 1 business day")
    bullet(doc, "$0 application fee")
    copy(doc, "Form title: Get Your Personalized Program Guide", bold=True)
    source(doc, "Response-time promise — confirm with Enrollment before publish", status="unverified")

    section(doc, "UAGC FAQs")
    faqs = [
        (
            "Will my previous college credits transfer to UAGC?",
            "UAGC offers a generous transfer credit policy — up to 75% of your bachelor's credits can transfer in. This includes prior learning assessment, military credit evaluation, and professional certifications. An advisor can review your transcripts for free.",
            "Matches the approved paid FAQ.",
            "verified",
            None,
        ),
        (
            "Is Global Campus an accredited university?",
            "UAGC is accredited by the WASC Senior College and University Commission (WSCUC), one of seven regional accreditors recognized by the U.S. Department of Education.",
            "WSCUC / ED recognition. “One of seven” is the regional-accreditor count — confirm wording with Comms.",
            "derived",
            None,
        ),
        (
            "How much will a degree cost?",
            "Undergraduate tuition is $485 per credit and graduate tuition is $625 per credit. Application fee is $0. A typical 3-credit course costs $1,455 for undergrad. 86% of UAGC students receive financial aid or scholarships that reduce out-of-pocket costs significantly.",
            "Matches the approved paid FAQ. $1,455 is 3 × $485.",
            "verified",
            None,
        ),
        (
            "How long does it take to complete a degree?",
            "New students typically finish a bachelor's in about four years. Transfer students often finish much faster — some in as little as 18 months.",
            "Illustrative timeline. Depends on transfer credits and pace.",
            "illustrative",
            None,
        ),
        (
            "Can I complete classes while working full time?",
            "Yes. All UAGC coursework is asynchronous — no set class times. 5-week terms mean you see progress faster, and you can study whenever your schedule allows, 24/7.",
            "Async format verified. “24/7” means the classroom is open, not that support is staffed around the clock.",
            "derived",
            None,
        ),
    ]
    more = [
        (
            "What specific programs does UAGC offer?",
            "UAGC offers 50+ programs across Business, Education, Health Care, IT, Criminal Justice, Liberal Arts, and Social & Behavioral Science — from associate through doctoral degrees.",
            "Matches the approved paid trust line: 50+ online programs.",
            "verified",
            None,
        ),
        (
            "What financial aid options are available?",
            "Eligible students can access federal Pell Grants, federal loans, UAGC scholarships, military benefits (GI Bill, TA, MyCAA), and employer tuition reimbursement through 1,500+ partner organizations. An advisor helps you find every dollar at no cost.",
            "1,500+ partners verified. Name Tuition Assistance separately from the Liberty Grant.",
            "verified",
            None,
        ),
        (
            "Will I feel out of place going back to school?",
            "The average UAGC student is a working adult in their 30s. You'll be alongside people balancing the same things you are — jobs, families, career changes, and ambitions. The format is built specifically for non-traditional students.",
            "Average-age claim needs an IR source.",
            "unverified",
            None,
        ),
        (
            "Does UAGC work with employers and community organizations?",
            "Yes. UAGC partners with 1,500+ employers who offer tuition assistance. We maintain articulation agreements with community colleges and accept referrals from workforce development boards.",
            "1,500+ partners verified. Articulation and workforce-board wording — confirm with Partnerships.",
            "derived",
            None,
        ),
    ]
    for item in faqs:
        faq_block(doc, *item)
    label(doc, "Shown after “See all frequently asked questions”")
    for item in more:
        faq_block(doc, *item)

    write_footer(doc)
    write_sticky(doc)

    path = os.path.join(OUTPUT_DIR, "organic-homepage-content.docx")
    doc.save(path)
    print(f"  ✓ {path}")


def generate_online_degrees():
    doc = setup_doc(
        "Online Degrees Hub — Page Content",
        "/organic/online-degrees",
    )
    copy(
        doc,
        "Discovery page. No request form in the hero. Program accordion copy is in program-finder-content.docx.",
        italic=True,
        size=9.5,
    )

    section(doc, "Hero")
    copy(doc, "University of Arizona Global Campus", italic=True, size=9.5)
    copy(doc, "Your Degree,", bold=True, size=14)
    copy(doc, "Your Schedule", bold=True, size=14)
    copy(
        doc,
        "50+ programs from associate to doctoral — 100% online, one 5-week class at a time. Built for people who work, parent, serve, and can't put life on hold.",
    )
    source(doc, "50+ and 100% online verified. Many graduate courses are 6 weeks, and doctoral capstone courses can be 9 weeks.", status="derived", prefer="One class at a time — 5 weeks undergraduate, 6 weeks for many graduate courses.")
    label(doc, "Trust pills")
    copy(doc, "Same four pills as the homepage: $485/credit · 5-Week Courses · WSCUC Accredited · $0 to Apply")
    source(doc, "Same four pills as the approved paid landings.", status="verified")

    section(doc, "Section Navigation")
    copy(doc, "Your Path · Programs · Tuition · Areas · Stories · Careers · Get Started · FAQ")

    section(doc, "Start With Your Situation")
    copy(doc, "Transfer credits, military benefits, graduate programs, or a new career field — pick the path that matches why you're here.")
    paths = [
        ("Transfer Students", "Free transcript evaluation — see how many credits count before you apply."),
        ("Military & Spouses", "GI Bill, TA, MyCAA, and PCS-friendly enrollment — benefits that follow you."),
        ("Graduate Programs", "Master's and doctoral degrees online — same flexible format, advanced credentials."),
        ("Career Changers", "Browse accounting, IT, healthcare, criminal justice, and more — match your next role."),
    ]
    for title, description in paths:
        label(doc, title)
        copy(doc, description)
    source(doc, "GI Bill, TA, and MyCAA are accepted benefits. Do not equate TA with the $250 Liberty Grant.", status="verified")

    program_finder_note(doc, "Search Online Degree Programs")

    section(doc, "Tuition Highlights")
    highlights = [
        ("$485", "per credit hour — Undergraduate · payment plans available"),
        ("86%", "receive financial aid — Grants, scholarships & employer tuition programs"),
        ("GI Bill", "& military benefits accepted — TA, MyCAA, and military spouse support"),
        ("$0", "application fee — Apply free — no obligation to enroll"),
    ]
    for stat, text in highlights:
        bullet(doc, text, bold_prefix=f"{stat} — ")
    source(doc, "Matches the approved paid tuition tiers and aid headline. $0 to apply is on those pages. GI Bill, Tuition Assistance, and MyCAA are accepted benefits.", status="verified")

    ways_to_save(doc)

    interest_areas(
        doc,
        "What Do You Want to Study?",
        "Whether you're advancing in your field or changing direction entirely, browse by area — then explore programs that match your goals.",
        AREAS,
        "Not sure where to start?",
    )
    copy(doc, "Area cards link to the live uagc.edu area pages. Accounting & Finance is not its own card on this grid.", italic=True, size=9.5)

    video_stories(doc, HUB_VIDEOS)

    section(doc, "Where UAGC Graduates Go")
    copy(doc, "Salary ranges and common job titles by field — plus lifetime career services and Handshake employer access from day one.")
    outcomes = [
        ("Business & Management", "AA, BA, MBA", "$55K – $95K", "8%", "Operations Manager, Business Analyst, Project Manager"),
        ("Health Care Administration", "BA, MA", "$60K – $110K", "28%", "Health Services Manager, Clinical Coordinator, Practice Administrator"),
        ("Information Technology", "BS, MISM", "$65K – $115K", "15%", "Systems Administrator, Cybersecurity Analyst, IT Project Manager"),
        ("Criminal Justice & Public Safety", "AA, BA", "$48K – $85K", "5%", "Federal Agent, Probation Officer, Crime Analyst"),
    ]
    for area, degrees, salary, growth, titles in outcomes:
        label(doc, area)
        copy(doc, f"{degrees} · {salary} · {growth} growth")
        copy(doc, titles)
    source(
        doc,
        "Salary ranges and growth rates need a BLS or Lightcast citation on the line, the same way the paid career module does. Do not publish unsourced ranges.",
        status="unverified",
    )
    copy(doc, "Browse Programs")

    section(doc, "Start Your Journey")
    copy(doc, "Prepare yourself to begin your enrollment process by reviewing some basic information before you get started.")
    steps = [
        ("Transfer Credits", "Decrease your time to completion by transferring your past credits.", "https://www.uagc.edu/admissions/traditional"),
        ("Application", "Gather any documents you'll need and keep them handy. Your Admission Specialist will be prepared to answer any questions you have through the application process.", "https://www.uagc.edu/request-information"),
        ("Funding Options", "As a UAGC student, you'll have access to flexible tuition options and a range of payment plans designed to fit your unique circumstances.", "https://www.uagc.edu/tuition-financial-aid"),
    ]
    for title, description, href in steps:
        label(doc, title)
        copy(doc, description)
        copy(doc, href, italic=True, size=9)

    section(doc, "Ready to Start Your Degree?")
    copy(doc, "Connect with an advisor, explore programs, or take the next step toward enrollment.")
    bullet(doc, "Get instant answers online", bold_prefix="Chat with an Advisor — ")
    bullet(doc, "+1 866 711 1700", bold_prefix="Call an Advisor — ")
    bullet(doc, "We'll reach out to you", bold_prefix="Request Information — ")
    bullet(doc, "$0 application fee", bold_prefix="Apply Now — ")
    copy(doc, "No obligation · WSCUC Accredited · Classes start every few weeks", italic=True, size=9.5)
    source(doc, "Organic pages use +1 866 711 1700. Paid landing docs use (855) 210-4959. Confirm which number belongs on this page.", status="unverified")

    accreditation(doc)

    section(doc, "Or Request Information Here")
    copy(doc, "Get paired with an enrollment advisor who can help you find the right program, transfer credits, and understand your cost.")
    copy(doc, "It only takes a minute. No obligation.")

    section(doc, "Frequently Asked Questions About Online Degrees")
    faqs = [
        (
            "Will employers respect a UAGC degree?",
            "UAGC is part of the University of Arizona enterprise and regionally accredited by WSCUC — a recognized accreditor held to rigorous standards for academic quality, student learning, and institutional integrity. Your diploma comes from an accredited, nonprofit university. Career services provides résumé support, interview coaching, and access to Handshake's employer network to help graduates connect with hiring managers who value online credentials.",
            "Accreditation and UA affiliation verified. Handshake access — confirm with Career Services.",
            "derived",
            None,
        ),
        (
            "How much does it actually cost — and can I afford it?",
            "Undergraduate tuition is $485 per credit and graduate tuition is $625 per credit. Application fee is $0. 86% of UAGC students receive financial aid or scholarships. Military students can use GI Bill, Tuition Assistance, and MyCAA benefits. Your enrollment advisor can walk you through a personalized cost estimate before you commit.",
            "Matches the approved paid tuition tiers and aid headline.",
            "verified",
            None,
        ),
        (
            "Will my existing credits or experience count?",
            "UAGC offers a generous transfer credit policy — up to 75% of your bachelor's credits can transfer in. This includes prior learning assessment, military credit evaluation, and professional certifications. An advisor can review your transcripts for free.",
            "Matches the approved paid FAQ.",
            "verified",
            None,
        ),
        (
            "How do 5-week courses actually work?",
            "You take one course at a time, each lasting 5 weeks (6 weeks for graduate, 9 weeks for doctoral capstone). Coursework is asynchronous — no set class times — so you log in and study when it fits your schedule. Each course has clear weekly milestones, and your instructor is available throughout. Most students spend 15–20 hours per week on coursework.",
            "Course lengths match the catalog footnote. 15–20 hours is a typical estimate, not a published stat.",
            "derived",
            None,
        ),
        (
            "What support is available for military students and spouses?",
            "UAGC accepts GI Bill, Tuition Assistance, and MyCAA benefits. Military credits and training transfer seamlessly, and our military-experienced advisors understand PCS moves, deployment schedules, and the transition to civilian careers. Military spouses receive dedicated support to maintain enrollment continuity across relocations.",
            "Benefits accepted. “Seamlessly” overclaims — credits are evaluated.",
            "derived",
            "Military training is evaluated for credit. It is not an automatic transfer.",
        ),
        (
            "Do you offer master's and doctoral programs?",
            "Yes. UAGC offers programs from associate through doctoral level — all 100% online. Graduate programs include master's degrees in organizational leadership, education, and more. Our doctoral programs feature dedicated dissertation support and faculty mentorship. Every degree level follows the same flexible, one-course-at-a-time format.",
            "100% online verified. Confirm “dissertation support” covers DPS applied projects as well as dissertations.",
            "derived",
            None,
        ),
        (
            "What kind of support will I get as an online student?",
            "Every student is assigned a dedicated enrollment advisor and has access to academic tutoring, a 24/7 online library, career services, and technical support. If you have a disability or need accommodations, our accessibility team will work with you to ensure you have what you need. You're never navigating this alone.",
            "24/7 applies to the library. Do not imply advisors are staffed 24/7.",
            "derived",
            None,
        ),
    ]
    for item in faqs:
        faq_block(doc, *item)

    write_footer(doc)
    write_sticky(doc)

    path = os.path.join(OUTPUT_DIR, "organic-online-degrees-content.docx")
    doc.save(path)
    print(f"  ✓ {path}")


def generate_blog():
    doc = setup_doc(
        "Blog — What is the Difference Between a PhD and a Doctorate?",
        "/organic/blog/what-difference-between-phd-and-doctorate",
    )
    copy(doc, "Doctoral Program", italic=True, size=9.5)
    copy(doc, "UAGC Staff Member")
    copy(doc, "Published Jun 4, 2021 · Updated Apr 13, 2026 · 8 min read")
    source(doc, "Dates are the prototype article meta. Confirm the live post date before handoff.", status="derived")

    section(doc, "Key Takeaways")
    takeaways = [
        "All PhDs are doctorates, but not all doctorates are PhDs. Doctorate is an umbrella term for the highest level of academic achievement.",
        "The PhD is built for researchers. It’s designed for those interested in generating new knowledge through scientific research.",
        "The DPS is built for practitioners. The Doctor of Professional Studies is a terminal degree for experienced professionals who want to apply advanced research to real-world challenges.",
        "Neither degree outranks the other. Both the PhD and the DPS are terminal degrees. The difference is purpose, not prestige.",
        "Doctoral degrees are rare and in demand. Doctoral degree holders represent a small fraction of the educated workforce, making any doctoral credential distinguished.",
        "The right degree depends on your goals. If you’re drawn to scholarship, the PhD is your path. If you’re a seasoned professional looking to lead and drive change, the DPS may be better.",
    ]
    for line in takeaways:
        bullet(doc, line)

    sections = [
        (
            "What’s the Difference Between a PhD and Doctorate? (DPS Explained)",
            [
                "At first glance, it’s easy to confuse the terms PhD and doctorate. After all, they both represent the pinnacle of the academic experience – often the result of a lifelong pursuit – and those who hold the distinction are often referred to as “doctor.” Yet the differences, subtle as they may be, are noteworthy and require much thought when putting together a plan for your future.",
            ],
        ),
        (
            "Is a PhD the Same as a Doctorate?",
            [
                "While the terms are closely related, they are not interchangeable. All PhDs are doctorates, but not all doctorates are PhDs. The PhD, also known as the Doctor of Philosophy, is a research degree, one of the most common types of doctoral degrees, awarded to graduates in many different fields.",
                "According to the American Psychological Association, the PhD is “intended for students interested in generating new knowledge through scientific research and/or gaining teaching experience.”",
                "The PhD is built around the pursuit of original research, producing knowledge that advances a field rather than applying it. PhD candidates typically spend years developing a specialized research question, conducting studies, and contributing findings to academic literature. For those drawn to university faculty positions, think tanks, or research institutions, the PhD remains the gold standard.",
            ],
        ),
        (
            "Research-Focused vs. Practice-Focused Doctoral Programs",
            [
                "Not all doctoral degrees are designed with the same goal in mind. While both research-focused and practice-focused programs sit at the highest level of education, they differ significantly in how knowledge is created, applied, and evaluated.",
                "Research-focused doctorates, most notably the PhD, are built around generating new knowledge. Students conduct independent, original research and produce a dissertation that contributes new theory or insights.",
                "Practice-focused doctorates—such as the Doctor of Professional Studies (DPS)—are designed for experienced professionals who want to apply advanced knowledge directly to real-world challenges. Students complete applied research projects focused on leadership, strategy, and innovation.",
            ],
        ),
        (
            "So, Where Does DPS Fit in the PhD vs. Doctorate Debate?",
            [
                "The Doctor of Professional Studies (DPS) occupies a unique space. While a PhD focuses on generating new knowledge through original research, a DPS is designed for professionals who want to apply advanced knowledge directly to real-world challenges. It bridges the gap between theory and practice, emphasizing leadership, problem-solving, and measurable impact.",
                "The DPS stands out as an applied, practice-oriented option offering the credibility of a terminal degree while focusing on results and professional advancement.",
            ],
        ),
        (
            "What Does a DPS Student Study?",
            [
                "The Doctor of Professional Studies is designed for experienced practitioners who want to apply advanced research and theory directly to challenges in their field. DPS programs typically emphasize applied research methods, organizational effectiveness, executive leadership, and ethical decision-making.",
                "Students bring years of professional experience into the classroom and leave with the analytical tools and scholarly foundation to act on that experience at the highest level.",
            ],
        ),
        (
            "What Is a Doctorate?",
            [
                "A doctorate, or doctoral degree, is an umbrella term for many degrees at the height of the academic ladder. Doctoral degrees fall under two categories:",
                "Research (Academic) includes: Doctor of Philosophy (PhD), Doctor of Business Administration (DBA), Doctor of Education (EdD), Doctor of Theology (ThD).",
                "Applied (Professional) includes: Doctor of Medicine (MD), Doctor of Optometry (OD), Doctor of Psychology (PsyD), Juris Doctor (JD).",
                "As the PhD is more academic, research-focused, and heavy on theory, an applied doctoral degree is intended for you to master a subject in both theory and practice.",
            ],
        ),
        (
            "Can a PhD Be Called a Doctor?",
            [
                "Yes. Anyone who has earned a doctoral degree can accurately refer to themselves as “doctor.” The word reflects completion of a doctorate, whether that degree is a PhD, EdD, DBA, DPA, PsyD, DMA, or another credential.",
                "In everyday life, context matters. In a hospital, “doctor” means a physician. In a university or professional setting, “doctor” may refer to someone with a doctorate in education, psychology, business, or another discipline. The title is valid in both cases.",
            ],
        ),
        (
            "Doctoral Degrees Are in Demand",
            [
                "Whether you are pursuing a PhD, PsyD, MD, or JD, your decision to take your education to the next level puts you in elite company. As reported in Forbes, a 2024 survey indicates U.S. colleges and universities conferring doctoral degrees is at an all-time high, with a 3.1% increase year over year since 2020.",
                "What’s pushing these high achievers? It’s a love of lifelong learning and a passion for their chosen profession, plus all the benefits that come with advanced degrees.",
            ],
        ),
    ]
    for heading, paragraphs in sections:
        section(doc, heading)
        for paragraph in paragraphs:
            copy(doc, paragraph)
    source(
        doc,
        "APA sentence needs the APA source link. Forbes 3.1% needs the article URL. Confirm UAGC actually offers each degree named before implying they are UAGC programs.",
        status="unverified",
    )
    copy(
        doc,
        "Pull quote: “The decision to pursue a doctoral degree puts you in elite company — conferrals are at an all-time high with 3.1% year-over-year growth.” — Forbes, 2024 Survey Report",
        italic=True,
    )

    section(doc, "Sidebar — Find Your Doctoral Program")
    copy(doc, "Recommended: Doctor of Professional Studies in Organizational Leadership")
    programs = [
        (
            "Doctor of Professional Studies in Organizational Leadership",
            "Applied · Online · 2.5–3 years · 60 credits",
            "Applied research & organizational impact",
            "Experienced professionals & executives",
            "Financial aid available · $0 to apply",
            "Request DPS Info",
            ["Lead organizational change initiatives", "Apply research to executive-level decisions", "Earn the title of Doctor while working full-time"],
        ),
        (
            "Doctor of Education (EdD) in Curriculum & Instruction",
            "Applied · Online · 3–4 years · 60 credits",
            "Educational leadership & curriculum design",
            "Educators & school administrators",
            "Financial aid available · $0 to apply",
            "Request EdD Info",
            ["Design and evaluate K-12 and higher ed curricula", "Lead instructional improvement initiatives", "Qualify for superintendent or dean-level roles"],
        ),
        (
            "Doctor of Education (EdD) in Organizational Leadership",
            "Applied · Online · 3–4 years · 60 credits",
            "Organizational innovation & change management",
            "Leaders in education & nonprofit sectors",
            "Financial aid available · $0 to apply",
            "Request EdD Info",
            ["Drive innovation in education and nonprofit orgs", "Build change-management frameworks", "Advance to C-suite or senior leadership"],
        ),
        (
            "PhD Programs (Research-Focused)",
            "Research · Hybrid · 4–7 years · 72 credits",
            "Original research & theory development",
            "Aspiring academics & researchers",
            "Varies by program · Assistantships may be available",
            "Explore PhD Options",
            ["Conduct original, publishable research", "Qualify for tenure-track faculty positions", "Contribute new knowledge to your discipline"],
        ),
    ]
    for name, facts, focus, best_for, cost, cta, outcomes in programs:
        label(doc, name)
        copy(doc, facts)
        copy(doc, f"Focus: {focus}")
        copy(doc, f"Best for: {best_for}")
        for outcome in outcomes:
            bullet(doc, outcome)
        copy(doc, cost)
        copy(doc, cta, bold=True)
    source(
        doc,
        "Doctoral cards no longer show a per-credit rate. The paid landings price undergraduate and graduate programs, not these doctoral programs. “Hybrid,” 72 credits, assistantships, and job-title outcomes still need catalog confirmation. The PhD card is a category, not a single UAGC program.",
        status="derived",
    )

    label(doc, "Comparison used by the filter tool")
    rows = [
        ("Focus", "Original research & theory", "Applied research & practice"),
        ("Best for", "Aspiring academics & researchers", "Experienced professionals & leaders"),
        ("Culminates in", "Traditional dissertation", "Applied research project"),
        ("Career path", "Academia, research institutions", "Executive leadership, consulting"),
        ("Typical duration", "4–7 years", "2.5–3 years"),
        ("Work while studying?", "Difficult", "Designed for it"),
    ]
    copy(doc, "Label · PhD · DPS", bold=True)
    for label_text, phd, dps in rows:
        bullet(doc, f"PhD: {phd} · DPS: {dps}", bold_prefix=f"{label_text} — ")

    section(doc, "In-article call to action")
    copy(doc, "Ready to Lead, Not Just Research?", bold=True, size=12)
    copy(doc, "UAGC's Doctor of Professional Studies in Organizational Leadership is designed for experienced professionals who want to apply advanced research to real-world challenges — 100% online, in as few as 2.5 years.")
    copy(doc, "Explore the DPS Program → https://www.uagc.edu/online-degrees/doctoral/organizational-leadership")
    source(doc, "Program page: uagc.edu/online-degrees/doctoral/organizational-leadership. That page lists 60 credits and about 2.5–3 years.", status="verified")

    section(doc, "Article FAQs")
    faqs = [
        ("Is a Doctor of Professional Studies the Same as a PhD?",
         "No. Though both are terminal doctoral degrees that earn you the title of “Doctor,” they serve different purposes. A PhD is designed for original academic research, while a DPS is designed for experienced professionals applying advanced knowledge to real-world challenges."),
        ("Is a Doctor of Professional Studies a Real Doctorate?",
         "Yes. A DPS is a legitimate, accredited terminal degree recognized by the U.S. Department of Education. It requires the same level of academic rigor as a PhD."),
        ("Can I Be Called “Doctor” with a Doctor of Professional Studies?",
         "Yes. Graduates of a DPS program have earned a doctoral-level degree and may use the title “Dr.”"),
        ("Is a PhD Higher than a Doctor of Professional Studies?",
         "No. Both degrees sit at the same level—the terminal degree. One is not superior to the other; they prepare graduates for different career paths."),
        ("Who Should Pursue a Doctor of Professional Studies Instead of a PhD?",
         "The DPS is best suited for experienced professionals who want to deepen their expertise, strengthen leadership capabilities, and apply research directly to organizational challenges. If your goal is to publish original theory or pursue a university research position, a PhD may be the better fit."),
        ("How Long Does It Take to Earn a Doctor of Professional Studies?",
         "Most DPS programs are designed to be completed in 2.5 to 3 years. Because they are built for working professionals, many programs offer flexible or hybrid formats."),
    ]
    for question, answer in faqs:
        faq_block(doc, question, answer, source_where="Confirm against the UAGC DPS catalog page before publish. “Same rigor as a PhD” and “hybrid” need catalog or Comms approval.", source_status="derived")

    section(doc, "Your Path to the Pinnacle of Education")
    copy(doc, "You know that a college education serves as the foundation for your professional future, but a doctoral degree is a big commitment. Before you make the decision, arm yourself with as much information as possible and ask yourself if you have the time and the passion to pursue what will be a life-changing degree.")
    copy(doc, "Choosing between a PhD and other doctoral degrees depends on your career goals—research, leadership, or professional practice. If you’re ready for that change, put together your questions and contact an advisor at UAGC today.")

    section(doc, "Related articles")
    related = [
        ("Industry Insights · Jun 8, 2026 · 6 min read", "How to Use AI Without Letting It Do the Thinking for You"),
        ("Military · Jun 2, 2026 · 5 min read", "Celebrating the United States Army’s Birthday"),
        ("Student Lifestyle and Success · Jun 2, 2026 · 9 min read", "UAGC Student Simona Thomas Redefines What It Means to Live Simply"),
    ]
    for meta, title in related:
        bullet(doc, meta, bold_prefix=f"{title} — ")
    source(doc, "Related-card dates differ slightly from the homepage blog module. Use the live post date.", status="outdated")

    path = os.path.join(OUTPUT_DIR, "organic-blog-phd-vs-doctorate-content.docx")
    doc.save(path)
    print(f"  ✓ {path}")


def generate_thank_you():
    doc = setup_doc(
        "Thank You — Page Content",
        "/organic/request-information/thank-you",
    )
    copy(
        doc,
        "Shown after a request-information submit. Sample preview uses first name Becky, Bachelor of Arts in Business Administration, and confirmation 7717243. Live values come from the form.",
        italic=True,
        size=9.5,
    )
    copy(doc, "No second request form. Header hides Request Info.", italic=True, size=9.5)

    section(doc, "Confirmation")
    copy(doc, "Home · Request Information · Thank You")
    copy(doc, "Step 1 Complete", bold=True)
    copy(doc, "Congratulations [First name],", bold=True, size=14)
    copy(doc, "Your future starts now.", bold=True, size=12)
    copy(doc, "[Program name]")
    copy(doc, "You just took the most important step — choosing to invest in yourself. Things are already in motion behind the scenes.")
    label(doc, "What's happening right now")
    bullet(doc, "Your request has been received and confirmed")
    bullet(doc, "Your advisor is being matched based on your program interest")
    bullet(doc, "Your transfer credit eligibility is being reviewed")
    bullet(doc, "Your personalized enrollment pathway is taking shape")
    copy(doc, "Start Your Application → https://cloud.mail.uagc.edu/apply", bold=True)
    copy(doc, "Explore Programs")
    bullet(doc, "$0 Application Fee")
    bullet(doc, "No Standardized Test Required")
    source(doc, "$0 apply and no standardized tests — uagc.edu/admission", status="verified")
    label(doc, "Next start")
    copy(doc, "Next Start · [next enrollable date, starts inside 14 days are hidden] · countdown")
    source(doc, "Same 3-week cycle as Upcoming Start Dates. Refresh when terms roll.", status="verified")

    section(doc, "Receipt")
    copy(doc, "Request submitted", bold=True)
    copy(doc, "Ref #[confirmation number] · Sent to [email]")
    copy(doc, "[Program name]")
    copy(doc, "Advisor contact within 1 business day")
    source(doc, "One-business-day promise — confirm with Enrollment before publish.", status="unverified")

    section(doc, "Page navigation")
    copy(doc, "Next Steps · What to Expect · Your Timeline · Your Program · What Students Are Saying")

    section(doc, "Your Path Forward")
    copy(doc, "Three clear steps from here to your first class. Your advisor will guide you through each one.")
    steps = [
        ("1", "Talk to an Advisor", "An Admission Specialist will reach out to help you find the program and schedule that fits your life.", "Learn About Advising", "https://www.uagc.edu/admission"),
        ("2", "Apply for Free", "Our streamlined online application takes about 15 minutes — no application fee, no standardized tests.", "Start Your Application", "https://cloud.mail.uagc.edu/apply"),
        ("3", "Get Ready for Class", "Set up your student portal, meet your support team, and prepare to start strong on day one.", "Explore Your Portal", "https://www.uagc.edu/student-experience"),
    ]
    for number, title, description, cta, href in steps:
        label(doc, f"Step {number} — {title}")
        copy(doc, description)
        copy(doc, f"{cta} → {href}")
    source(doc, "“About 15 minutes” is an estimate, not a measured application time.", status="illustrative")

    section(doc, "Have Questions that Can't Wait?")
    copy(doc, "Your support team is available around the clock.")
    copy(doc, "+1 866 711 1700", bold=True)
    copy(doc, "Let's Chat")
    source(
        doc,
        "“Around the clock” conflicts with the hours listed below. Use the hours, or name only the service that is actually 24/7.",
        status="conflict",
        prefer="Call or chat during the hours below.",
    )

    section(doc, "Your Advisor Support Team")
    copy(doc, "From enrollment to graduation, you'll have dedicated advisors for academic, financial, and personal guidance.")
    roles = [
        ("Admission Specialist", "Your first point of contact — walks you through the application, evaluates your transcripts, and builds a transfer credit plan."),
        ("Academic Advisor", "Stays with you from first course to cap and gown — maps your degree plan, tracks your progress, and adjusts when life shifts."),
        ("Financial Services Advisor", "Finds every dollar available to you — federal aid, scholarships, employer benefits, and military tuition assistance."),
    ]
    for title, description in roles:
        label(doc, title)
        copy(doc, description)
    label(doc, "Available 7 days a week")
    copy(doc, "Phone, chat, and email")
    bullet(doc, "5 a.m. – 7 p.m. PT", bold_prefix="Mon – Thu — ")
    bullet(doc, "5 a.m. – 5 p.m. PT", bold_prefix="Friday — ")
    bullet(doc, "7 a.m. – 4 p.m. PT", bold_prefix="Sat – Sun — ")
    source(doc, "Confirm these hours with Enrollment. They are not 24/7.", status="unverified")

    section(doc, "How Quickly Could You Graduate?")
    copy(doc, "Interactive Timeline Tool", italic=True, size=9.5)
    copy(doc, "See your personalized finish line — adjust your degree, credits, and pace below.")
    label(doc, "Degree level")
    bullet(doc, "64 credits · up to 46 transfer · 5-week courses", bold_prefix="Associate — ")
    bullet(doc, "120 credits · up to 90 transfer · 5-week courses", bold_prefix="Bachelor's — ")
    bullet(doc, "36 credits · up to 9 transfer · 6-week courses", bold_prefix="Master's — ")
    source(doc, "Bachelor 90 and master’s 9 match catalog / live transfer pages. Confirm the 64-credit associate and 46-credit transfer cap.", status="derived")
    label(doc, "Pace")
    bullet(doc, "No breaks", bold_prefix="Continuous — ")
    bullet(doc, "Some breaks", bold_prefix="Steady — ")
    bullet(doc, "Regular breaks", bold_prefix="Flexible — ")
    copy(doc, "Result shows time, courses left, and credits left.")
    copy(doc, "Estimates based on UAGC's continuous calendar (5-week undergrad / 6-week graduate courses, 3 credits each, ~50 instructional weeks/year). Actual timelines depend on program, transfer evaluation, and course availability. Transfer credit evaluation is free.")
    source(doc, "Footnote is the right qualifier. ~50 weeks/year is a planning assumption.", status="derived")

    section(doc, "Your Program at a Glance")
    copy(doc, "Default preview is Bachelor of Arts in Business Administration. Other programs hide this block until program-specific facts are added.", italic=True, size=9.5)
    copy(doc, "Here's what graduates with your degree are doing — and who'll help you get there.")
    label(doc, "Career Paths")
    for title, growth in [
        ("Operations Manager", "+8%"),
        ("Team Lead / Supervisor", "+6%"),
        ("Human Resources Manager", "+5%"),
        ("Training & Development Manager", "+6%"),
        ("Business Consultant", "+11%"),
        ("Project Manager", "+6%"),
    ]:
        bullet(doc, growth, bold_prefix=f"{title} — ")
    source(doc, "Growth percents need a BLS or Lightcast citation before publish.", status="unverified", indent_cm=0.3)
    label(doc, "Faculty")
    copy(doc, "Ronald Beach, PhD — Lead Faculty, Professor, College of Professional Advancement")
    source(doc, "Confirm the faculty record is current on uagc.edu.", status="derived")
    label(doc, "Students")
    copy(doc, 'Vincent "Rocco" Vargas — BA in Social and Criminal Justice, 2023 — “UAGC gave me the tools and confidence to take my career to the next level.”')
    copy(doc, "Jessica Smith — Master of Arts in Psychology, 2023 — “The flexibility allowed me to balance school, work, and family while still excelling.”")
    copy(doc, "Wendy Bosquez — BA in Communication Studies, 2024 — “My professors were invested in my success from day one.”")
    source(doc, "These quotes differ from the video-story quotes. Use the approved transcript or drop them.", status="illustrative")
    label(doc, "Highlights")
    bullet(doc, "IACBE-accredited program")
    bullet(doc, "Accelerated 5-week courses")
    bullet(doc, "1 course at a time")
    bullet(doc, "120 credits total")
    source(doc, "IACBE applies to specific business programs, not every business degree. Confirm this BA is on the IACBE list.", status="derived")

    section(doc, "Programs Other Students Considered")
    copy(doc, "Students interested in your program also explored these degrees")
    considered = [
        ("Associate of Arts in Business", "AA", "Build core business fundamentals — a faster path that stacks into a bachelor's.", "68% of BA Business students explored this first"),
        ("Bachelor of Arts in Healthcare Administration", "BA", "Apply business acumen to healthcare — manage teams, budgets, and operations.", "Popular with career-changers in business"),
        ("Bachelor of Arts in Leadership", "BA", "Sharpen strategic thinking, team dynamics, and organizational leadership.", "Complements business with leadership focus"),
    ]
    for name, degree, description, reason in considered:
        label(doc, f"{name} ({degree})")
        copy(doc, description)
        copy(doc, reason, italic=True)
    source(doc, "“68% explored this first” has no source. Remove it or replace it with a real inquiry stat.", status="unverified")

    section(doc, "Ready to Take the Next Step?")
    copy(doc, "Your application is free and takes about 15 minutes. No obligation — your advisor is here to help along the way.")
    copy(doc, "Apply Now — It's Free → https://cloud.mail.uagc.edu/apply", bold=True)
    source(doc, "$0 apply verified. 15 minutes is an estimate.", status="illustrative")

    video_stories(doc, HOME_VIDEOS)
    blog_posts(
        doc,
        "Explore While You Wait",
        "Get a head start with articles chosen for incoming students.",
    )
    write_footer(doc)

    path = os.path.join(OUTPUT_DIR, "organic-thank-you-content.docx")
    doc.save(path)
    print(f"  ✓ {path}")


def generate_organic_pages():
    generate_organic_homepage()
    generate_online_degrees()
    generate_blog()
    generate_thank_you()


if __name__ == "__main__":
    print("Generating organic content documents...\n")
    generate_organic_pages()
    print(f"\nDone. Files in: {OUTPUT_DIR}")
