from rest_framework import generics
from rest_framework.response import Response
from rest_framework.views import APIView

from .serializers import ContactMessageSerializer


class PortfolioView(APIView):
    def get(self, request):
        return Response(
            {
                "name": "Fredrick Ogbodo Nnamdi",
                "role": "Backend Developer",
                "specialties": ["Python", "Django", "Go"],
                "location": "Abuja, Nigeria",
                "email": "ogbodofred@gmail.com",
                "phones": ["+234-706-422-7876", "+234-811-244-2661"],
                "summary": (
                    "Computer Science graduate and backend development practitioner "
                    "with hands-on experience building REST APIs and backend "
                    "applications. I bring a technical foundation in IT support, "
                    "systems administration, network support, and troubleshooting. "
                    "I’m interested in building reliable server-side applications "
                    "and AI-powered software solutions."
                ),
                "skills": [
                    {"category": "Languages", "items": ["Python", "Go", "SQL"]},
                    {"category": "Backend", "items": ["Django", "REST APIs"]},
                    {
                        "category": "Databases",
                        "items": ["PostgreSQL", "MySQL", "SQLite"],
                    },
                    {"category": "Tools", "items": ["Git", "GitHub"]},
                    {
                        "category": "Systems",
                        "items": [
                            "OS troubleshooting",
                            "Hardware & software installation",
                            "Network support",
                            "System monitoring",
                            "Backups",
                        ],
                    },
                ],
                "projects": [
                    {
                        "name": "School Management System",
                        "description": (
                            "A school administration platform for student performance, "
                            "attendance, and school information, with dedicated "
                            "dashboards for students, teachers, and administrators."
                        ),
                        "stack": ["Django"],
                        "url": "https://github.com/ogbodo26/School_Management_System",
                        "number": "01",
                    },
                    {
                        "name": "Travel Booking System",
                        "description": (
                            "A Django travel-booking project with a structured "
                            "application layout, dedicated travel app, and SQLite "
                            "database."
                        ),
                        "stack": ["Django", "SQLite"],
                        "url": "https://github.com/ogbodo26/travel-booking-system",
                        "number": "02",
                    },
                ],
                "experience": [
                    {
                        "company": "Learn2Earn NG",
                        "role": "Software & AI-Native Engineering Fellow",
                        "period": "Feb 2026 — Present",
                        "location": "Remote",
                        "details": [
                            "Build backend applications and software systems.",
                            "Develop REST APIs using Python, Django, and Go.",
                            "Build AI-powered applications and integrate AI capabilities.",
                            "Work with databases; write, test, debug, and improve code.",
                            "Collaborate with software engineers on development tasks.",
                        ],
                    },
                    {
                        "company": "Sulad Tech Innovative Hub",
                        "role": "IT Support / Virtual Assistant",
                        "period": "Jan 2023 — Aug 2025",
                        "location": "Otukpo, Benue State",
                        "details": [
                            "Installed hardware and software and troubleshot user and system issues.",
                            "Performed system maintenance and monitoring.",
                            "Prepared technical and administrative documents, reports, and presentations.",
                            "Responded to user and customer inquiries and helped resolve issues.",
                        ],
                    },
                    {
                        "company": "Holy Child Model School",
                        "role": "Administrative Assistant / Technical Support / IT Consultant",
                        "period": "Apr 2021 — Dec 2022",
                        "location": "Otukpo, Benue State",
                        "details": [
                            "Supported hardware, software, and networking; diagnosed system inefficiencies.",
                            "Installed, configured, and maintained computer systems and peripherals.",
                            "Monitored performance, carried out backups, and supported data integrity.",
                            "Helped with system upgrades and trained staff to use IT systems.",
                        ],
                    },
                    {
                        "company": "Ricky System Academy",
                        "role": "Virtual Assistant",
                        "period": "Dec 2018 — Feb 2021",
                        "location": "Otukpo, Benue State",
                        "details": [
                            "Maintained databases, correspondence, and digital documentation.",
                            "Conducted online research, prepared reports, and provided remote support.",
                        ],
                    },
                    {
                        "company": "Ministry of Sports, Uyo Township Stadium",
                        "role": "Assistant Sport Supervisor (NYSC)",
                        "period": "Nov 2017 — Nov 2018",
                        "location": "Akwa Ibom State",
                        "details": [
                            "Coordinated sporting activities, schedules, and event logistics.",
                            "Maintained sports equipment and assisted coaches with daily activities.",
                        ],
                    },
                    {
                        "company": "Igbudu Oil Investment",
                        "role": "Customer Service Representative",
                        "period": "Dec 2016 — Oct 2017",
                        "location": "Otukpo, Benue State",
                        "details": [
                            "Maintained customer records and supported onboarding.",
                            "Resolved inquiries and complaints, processed orders and returns, and followed up on issues.",
                        ],
                    },
                    {
                        "company": "Kaduna Refinery and Petrochemical Company (KRPC/NNPC)",
                        "role": "IT Personnel — Network Unit, ETSD",
                        "period": "Jun 2015 — Nov 2015",
                        "location": "Kaduna State",
                        "details": [
                            "Supported software and hardware installation and troubleshooting.",
                            "Assisted with network issues, uptime monitoring, and help-desk support.",
                            "Checked system memory and disk storage to help keep systems operational.",
                        ],
                    },
                    {
                        "company": "Samtex Computer Training Center",
                        "role": "Computer Instructor",
                        "period": "Mar 2011 — Aug 2012",
                        "location": "Otukpo, Benue State",
                        "details": [
                            "Taught computer literacy, Microsoft Office, CorelDRAW, hardware, and operating systems.",
                            "Designed practical lessons and led hands-on computer classes.",
                        ],
                    },
                ],
                "education": {
                    "institution": "Ebonyi State University",
                    "location": "Abakaliki, Ebonyi State",
                    "degree": "B.Sc. Computer Science",
                    "result": "Second Class Upper Division",
                    "period": "2012 — 2016",
                },
                "certifications": [
                    "Certified in Health, Safety and Environment (HSE)",
                    "Certified Executive Virtual Assistant",
                ],
                "leadership": "Former Head Instructor, Samtex Computer Training Center",
                "github": "https://github.com/ogbodo26",
            }
        )


class ContactMessageCreateView(generics.CreateAPIView):
    serializer_class = ContactMessageSerializer
