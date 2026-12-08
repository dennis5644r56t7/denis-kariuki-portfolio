"""
Build the CV PDF in the ORIGINAL CV's design, with content matching the website.

Every project and claim here matches the live site. QR at top right of page 1,
caption 'Scan me', encoding SITE_URL. No typed URL in the document. No Phantom
AI, no Chama, no Lenix Corp, no KRA, no Kimess.

    python new-site/make_cv.py
"""

from io import BytesIO
from pathlib import Path

import qrcode
from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER, TA_LEFT
from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import (
    BaseDocTemplate,
    Frame,
    Image,
    KeepTogether,
    PageBreak,
    PageTemplate,
    Paragraph,
    Spacer,
    Table,
    TableStyle,
)

SITE_URL = 'https://denis-kariuki-portfolio.netlify.app'
ROOT = Path(__file__).resolve().parent.parent
OUTPUTS = [ROOT / 'Denis_Kariuki_CV.pdf', ROOT / 'new-site' / 'public' / 'Denis_Kariuki_CV.pdf']

W, H = letter
RULE = colors.black
BODY = 'Times-Roman'
BOLD = 'Times-Bold'
ITAL = 'Times-Italic'

s = {
    'name': ParagraphStyle('name', fontName=BOLD, fontSize=13, leading=15, alignment=TA_CENTER),
    'contact': ParagraphStyle('contact', fontName=BODY, fontSize=8.6, leading=11, alignment=TA_CENTER),
    'qrlabel': ParagraphStyle('qrlabel', fontName=BODY, fontSize=6.5, leading=8, alignment=TA_CENTER),
    'section': ParagraphStyle('section', fontName=BOLD, fontSize=9.8, leading=12, alignment=TA_LEFT,
                              spaceBefore=9, spaceAfter=2),
    'body': ParagraphStyle('body', fontName=BODY, fontSize=9.2, leading=11.9, alignment=TA_LEFT),
    'role': ParagraphStyle('role', fontName=BOLD, fontSize=9.2, leading=11.8, alignment=TA_LEFT),
    'meta': ParagraphStyle('meta', fontName=ITAL, fontSize=9, leading=11.6, alignment=TA_LEFT,
                           textColor=colors.HexColor('#333333')),
    'bullet': ParagraphStyle('bullet', fontName=BODY, fontSize=9, leading=11.5, alignment=TA_LEFT,
                             leftIndent=14, bulletIndent=2, spaceAfter=1),
    'project': ParagraphStyle('project', fontName=BOLD, fontSize=9.2, leading=11.5, alignment=TA_LEFT,
                              spaceBefore=4),
}


def qr_png(url: str) -> bytes:
    qr = qrcode.QRCode(error_correction=qrcode.constants.ERROR_CORRECT_M, box_size=12, border=2)
    qr.add_data(url)
    qr.make(fit=True)
    img = qr.make_image(fill_color='#000000', back_color='white').convert('RGB')
    b = BytesIO()
    img.save(b, format='PNG')
    return b.getvalue()


def rule():
    t = Table([['']], colWidths=[W - 108], rowHeights=[1])
    t.setStyle(TableStyle([
        ('LINEBELOW', (0, 0), (-1, -1), 0.6, RULE),
        ('TOPPADDING', (0, 0), (-1, -1), 0),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 0),
    ]))
    return t


def section(title):
    return [Paragraph(title.upper(), s['section']), rule()]


def bullets(items, style='bullet'):
    return [Paragraph(f'•&nbsp;&nbsp;{i}', s[style]) for i in items]


def job(role, meta, items):
    block = [Paragraph(role, s['role']), Paragraph(meta, s['meta']), Spacer(1, 1)]
    block += bullets(items)
    block.append(Spacer(1, 4))
    return KeepTogether(block)


def project(name, lines):
    return KeepTogether([Paragraph(name, s['project'])] + bullets(lines) + [Spacer(1, 2)])


def story(qr_path: Path):
    f = []

    header = Table([[
        [Paragraph('DENIS NDIRANGU KARIUKI', s['name']),
         Paragraph('+254 792 508 277&nbsp; |&nbsp; kariukidennis782@gmail.com&nbsp; |&nbsp; '
                   'Nairobi / Kisii, Kenya', s['contact'])],
        [Image(str(qr_path), width=56, height=56),
         Paragraph('Scan me', s['qrlabel'])],
    ]], colWidths=[W - 130, 60])
    header.setStyle(TableStyle([
        ('VALIGN', (0, 0), (-1, -1), 'TOP'),
        ('LEFTPADDING', (0, 0), (-1, -1), 0),
        ('RIGHTPADDING', (0, 0), (-1, -1), 0),
        ('TOPPADDING', (0, 0), (-1, -1), 0),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 0),
    ]))
    f.append(header)
    f.append(Spacer(1, 6))

    # Profile — verbatim from the website hero.
    f += section('Profile')
    f.append(Paragraph(
        "I'm a 2026 Software Engineering graduate from Kisii University, currently advancing my "
        "studies at the University of the People. I have practical experience in enterprise systems, "
        "school management, machine learning, and backend development, and I build and maintain the "
        "software organisations rely on, from business systems and library software to M-Pesa payments "
        "and AI tools. I work at Tamnet Systems in Kisii and take on freelance systems work alongside "
        "it. I keep things simple and dependable, because a business can't stop when the internet "
        "does. My attachment at Tamnet Systems, my freelance work, and my own projects have given me "
        "solid skills in scoping, database design, M-Pesa integration, ML model selection and "
        "training, and technical documentation.",
        s['body']))

    # Skills — same groups as the website Skills section.
    f += section('Skills')
    skills = [
        ('Languages:', 'Rust, Python, JavaScript / TypeScript, Kotlin, SQL'),
        ('Machine Learning:', 'WhisperX, GPT-SoVITS, PyAnnote, Demucs, EfficientNet, Groq, Azure AI, NVIDIA NIM, DeepSeek'),
        ('Frameworks &amp; Tools:', 'Tauri, Node.js, React, FastAPI, Android SDK, Docker, Git, Linux'),
        ('Infrastructure:', 'WebRTC, PostgreSQL, Redis, Supabase, Neon, Tinybird'),
        ('Payments:', 'M-Pesa Daraja API, Paystack, Stripe, Square'),
        ('AI Providers:', 'Claude API, Groq, GitHub Models, Azure AI, NVIDIA NIM, DeepSeek'),
        ('Security:', 'Burp Suite, client-side code review, SQL injection testing, authorised security testing'),
    ]
    data = [[Paragraph(f'<b>{k}</b> {v}', s['body'])] for k, v in skills]
    t = Table(data, colWidths=[W - 108])
    t.setStyle(TableStyle([('LEFTPADDING', (0, 0), (-1, -1), 0),
                           ('TOPPADDING', (0, 0), (-1, -1), 1.5),
                           ('BOTTOMPADDING', (0, 0), (-1, -1), 1.5)]))
    f.append(t)
    f.append(Paragraph(
        'I use Rust and Python for services, TypeScript and React for interfaces, and PostgreSQL, '
        'SQLite and Redis for data. The audio work behind OmniVoice used WhisperX, PyAnnote, '
        'GPT-SoVITS and Demucs.',
        s['body']))

    # Experience — matches the website timeline; school library system noted.
    f += section('Work Experience')
    f.append(job(
        'Software Developer &amp; ML Engineer &mdash; Tamnet Systems',
        'May 2025 &ndash; Present | Kisii, Kenya',
        [
            'I work on the school library systems, backend services with M-Pesa payments, and model training.',
            'I built and support the library system live at Kisii School, Ringa Boys High School, '
            'Sawagongo High School and Cardinal Otunga High School.',
            'Design and deploy AI-powered features for client-facing web and mobile products.',
            'Lead ML model selection, training pipelines, and inference optimization for production workloads.',
        ]))
    f.append(job(
        'Freelance Developer &mdash; Independent',
        '2022 &ndash; Present | Remote / Kenya',
        [
            'I took freelance jobs while at university, building systems for schools and SACCOs.',
            'I took on AI and SaaS projects alongside the freelance systems work.',
            'Built M-Pesa Daraja-integrated platforms handling real transactions for community financial systems.',
            'Completed AI data annotation work on Remotasks/Sama and RWS TrainAI platforms.',
        ]))

    f.append(PageBreak())

    # Projects — same set as the website (no projects that are not on the site).
    f += section('Key Projects')
    f.append(project('School library system &mdash; Tamnet Systems', [
        "I built this at Tamnet Systems during my attachment. It handles the book register, students, "
        'borrowing and overdue lists.',
        'The dashboard at Cardinal Otunga shows 1,765 books, 4,941 students and 14,726 active borrowings.',
        'I installed the same system at Kisii School, Ringa Boys and Sawagongo.',
    ]))
    f.append(project('School Stores System &mdash; Tauri &middot; Rust &middot; React &middot; SQLite', [
        'A management and accounting system for a school store: stock, suppliers, purchases, issues, '
        'requisitions, budgets, payments, assets and audit logs.',
        'Desktop client, server on the school network, and a web client.',
        'Built in progress. Not a retail checkout app.',
    ]))
    f.append(project('ENTITY Terminal Agent &mdash; Rust &middot; Groq API &middot; MCP Protocol', [
        'I built an agentic CLI tool in Rust implementing Model Context Protocol for extensible tool-calling loops.',
        'Groq API backend enables fast LLM responses within terminal-based developer workflows.',
    ]))
    f.append(project('OmniVoice Studio &mdash; WhisperX &middot; Demucs &middot; PyAnnote &middot; GPT-SoVITS &middot; Tauri', [
        'A tool that dubs videos into other languages for East African creators.',
        'Full pipeline: audio separation, speaker diarization, transcription, and voice synthesis.',
        'AMD Developer Hackathon ACT II (2026) submission.',
    ]))

    # Live test projects - no typed links; scan the QR for the live listing.
    f += section('Live test projects')
    f.append(Paragraph(
        'These are demos and experiments on my account, not the school systems. '
        'Scan the QR code for more information.', s['body']))
    f.append(Spacer(1, 3))

    
# Security and platforms — verbatim from the website.
    f += section('Security and platforms')
    f.append(Paragraph(
        'I have done authorised security reviews on private systems. In one engagement I used Burp '
        'Suite to test a client application and found that database commands were exposed in '
        'client-side JavaScript, which allowed queries and updates to be run directly against the '
        'database. I reported the finding through a responsible disclosure process. The work was '
        'under NDA, so I cannot name the client or share the technical detail.', s['body']))
    f.append(Spacer(1, 3))
    f.append(Paragraph(
        'I use Arch Linux on my second machine and work comfortably in a Linux environment. My main '
        'machine runs Windows because most of the schools and institutions I build for standardise '
        'on Windows.', s['body']))

    # Education — matches the website.
    f += section('Education')
    f.append(job(
        'BSc Software Engineering / Information Systems &mdash; Kisii University',
        'Graduated 2026',
        [
            'Final-year project: document forgery detection using EfficientNet-B4 with GradCAM explainability.',
            'Built real-world client systems during studies.',
        ]))
    f.append(job(
        'BSc Computer Science &mdash; University of the People',
        '2024 &ndash; Present',
        []))

    return f


def main():
    qr_path = ROOT / 'new-site' / 'qr-temp.png'
    qr_path.write_bytes(qr_png(SITE_URL))

    for output in OUTPUTS:
        output.parent.mkdir(parents=True, exist_ok=True)
        doc = BaseDocTemplate(
            str(output), pagesize=letter,
            leftMargin=54, rightMargin=54, topMargin=54, bottomMargin=46,
            title='Denis Ndirangu Kariuki - CV', author='Denis Ndirangu Kariuki',
        )
        frame = Frame(doc.leftMargin, doc.bottomMargin, doc.width, doc.height, id='main')
        doc.addPageTemplates([PageTemplate(id='all', frames=[frame])])
        doc.build(story(qr_path))
        print(f'Wrote {output}')

    qr_path.unlink(missing_ok=True)
    print(f'QR encodes: {SITE_URL}')


if __name__ == '__main__':
    main()
