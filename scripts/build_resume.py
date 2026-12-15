"""Build the one-page résumé PDF from resume/Shiva-Yadav-Resume.md.

Requires: pip install reportlab fonttools brotli

Markdown conventions:
  # Name                     first line
  plain lines before ##      headline, then contact lines
  ## SECTION                 section heading
  ### Left || Right          entry line; the right part (dates) is right-aligned
  _text_                     meta line under an entry (links, location)
  - text                     bullet
  **Label:** text            skills line
"""

from io import BytesIO
from pathlib import Path
import html
import re

from fontTools.ttLib import TTFont as FTFont
from fontTools.varLib.instancer import instantiateVariableFont
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import (Flowable, Paragraph, SimpleDocTemplate, Spacer,
                                Table, TableStyle)

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "resume/Shiva-Yadav-Resume.md"
OUTPUT = ROOT / "src/assets/Resume.pdf"
FONT = ROOT / "src/assets/fonts/mona-sans-sy.woff2"  # same face as the portfolio

# Static instances of the variable font. Text stays real, embedded and
# extractable; the PDF carries only the glyphs it uses.
for name, weight in (("Mona", 400), ("Mona-Semi", 600), ("Mona-Bold", 700)):
    font = instantiateVariableFont(FTFont(FONT), {"wght": weight, "wdth": 100})
    font.flavor = None
    # Give each instance its own name, or the PDF reader merges them into one.
    for rec in font["name"].names:
        if rec.nameID in (1, 3, 4, 6):
            rec.string = f"MonaSansSY-{weight}"
    buf = BytesIO()
    font.save(buf)
    buf.seek(0)
    pdfmetrics.registerFont(TTFont(name, buf))

INK = colors.HexColor("#15171c")
GREY = colors.HexColor("#4b5059")
ACCENT = colors.HexColor("#2440c8")
LINK = "#2440c8"

PAGE_W, _ = A4
MARGIN_X, MARGIN_Y = 42, 36
PAD = 6  # SimpleDocTemplate's frame padding on each side
WIDTH = PAGE_W - 2 * MARGIN_X - 2 * PAD

base = ParagraphStyle("body", fontName="Mona", fontSize=10, leading=13.2,
                      textColor=INK, spaceAfter=0)
S = {
    "name": ParagraphStyle("name", parent=base, fontName="Mona-Bold", fontSize=21,
                           leading=24, spaceAfter=2),
    "headline": ParagraphStyle("headline", parent=base, fontSize=10.5, leading=14,
                               spaceAfter=3),
    "contact": ParagraphStyle("contact", parent=base, fontSize=9.2, leading=12,
                              textColor=GREY),
    "section": ParagraphStyle("section", parent=base, fontName="Mona-Bold", fontSize=9.6,
                              leading=12, textColor=ACCENT),
    "entry": ParagraphStyle("entry", parent=base),
    "date": ParagraphStyle("date", parent=base, alignment=2, textColor=GREY),
    "meta": ParagraphStyle("meta", parent=base, fontSize=9.2, leading=12,
                           textColor=GREY, spaceAfter=1.5),
    "bullet": ParagraphStyle("bullet", parent=base, leftIndent=11, bulletIndent=1,
                             bulletFontName="Mona", bulletFontSize=9, spaceBefore=2),
    "body": ParagraphStyle("plain", parent=base, spaceBefore=1.5),
    "skill": ParagraphStyle("skill", parent=base, leftIndent=11, firstLineIndent=-11,
                            spaceBefore=2),
}


class Rule(Flowable):
    """A hairline under a section heading. Drawn, not text, so parsers skip it."""

    def __init__(self, width, color=colors.HexColor("#c9ccd3")):
        super().__init__()
        self.width, self.color = width, color

    def wrap(self, *_):
        return self.width, 4

    def draw(self):
        self.canv.setStrokeColor(self.color)
        self.canv.setLineWidth(0.6)
        self.canv.line(0, 2.5, self.width, 2.5)


def markup(text):
    text = html.escape(text, quote=False)
    text = re.sub(r"\[([^\]]+)\]\(([^)]+)\)",
                  rf'<link href="\2" color="{LINK}">\1</link>', text)
    return re.sub(r"\*\*(.+?)\*\*", r'<font name="Mona-Semi">\1</font>', text)


def entry(left, right, style=S["entry"], top=6):
    """One line with left text and right-aligned dates. Both cells sit on the
    same baseline, so text extraction reads them in order: title, then date."""
    date_w = 110 if right else 0
    t = Table([[Paragraph(markup(left), style), Paragraph(markup(right), S["date"])]],
              colWidths=[WIDTH - date_w, date_w])
    t.setStyle(TableStyle([("LEFTPADDING", (0, 0), (-1, -1), 0),
                           ("RIGHTPADDING", (0, 0), (-1, -1), 0),
                           ("TOPPADDING", (0, 0), (-1, -1), 0),
                           ("BOTTOMPADDING", (0, 0), (-1, -1), 0),
                           ("VALIGN", (0, 0), (-1, -1), "TOP")]))
    t.spaceBefore = top
    return t


story = []
header = []
in_header = True
first_in_section = False
for raw in SOURCE.read_text(encoding="utf-8").splitlines():
    line = raw.strip()
    if not line:
        continue
    if line.startswith("# "):
        story.append(Paragraph(markup(line[2:]), S["name"]))
    elif line.startswith("## "):
        if in_header:
            for i, text in enumerate(header):
                story.append(Paragraph(markup(text), S["headline" if i == 0 else "contact"]))
            in_header = False
        story += [Spacer(1, 7), Paragraph(markup(line[3:]), S["section"]), Rule(WIDTH)]
        first_in_section = True
        continue
    elif in_header:
        header.append(line)
        continue
    elif line.startswith("### "):
        left, _, right = line[4:].partition("||")
        story.append(entry(left.strip(), right.strip(), top=2 if first_in_section else 5))
    elif line.startswith("_") and line.endswith("_"):
        story.append(Paragraph(markup(line[1:-1]), S["meta"]))
    elif line.startswith("- "):
        story.append(Paragraph(markup(line[2:]), S["bullet"], bulletText="•"))
    elif line.startswith("**"):
        story.append(Paragraph(markup(line), S["skill"]))
    else:
        story.append(Paragraph(markup(line), S["body"]))
    first_in_section = False

OUTPUT.parent.mkdir(parents=True, exist_ok=True)
doc = SimpleDocTemplate(str(OUTPUT), pagesize=A4, leftMargin=MARGIN_X, rightMargin=MARGIN_X,
                        topMargin=MARGIN_Y, bottomMargin=MARGIN_Y,
                        title="Shiva Yadav – Résumé", author="Shiva Yadav",
                        subject="Data science, machine learning and software internships",
                        keywords="Python, machine learning, scikit-learn, SQL, Flask, React")
doc.build(story)
if doc.page != 1:
    raise SystemExit(f"Résumé must fit one page; it ran to {doc.page}. Trim content.")
print(f"Built {OUTPUT.relative_to(ROOT)} ({OUTPUT.stat().st_size:,} bytes, 1 page).")
