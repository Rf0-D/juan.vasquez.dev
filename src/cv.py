"""Uso opcional: python src/cv.py. Requiere reportlab, fonttools y Node.js."""
from io import BytesIO
from pathlib import Path
import json
import subprocess

from fontTools.ttLib import TTFont as Font
from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from reportlab.pdfgen.canvas import Canvas
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont

base = Path(__file__).resolve().parent.parent
assets = base / 'public' / 'assets'
js = "import * as profile from './src/data/perfil.ts'; process.stdout.write(JSON.stringify(profile));"
data = json.loads(subprocess.check_output(['node','--input-type=module','-e',js], cwd=base))
person = data['profile']
for key, name in [('Body','DMSans_400Regular'),('Bold','DMSans_700Bold'),('Display','SpaceGrotesk_700Bold')]:
    file = Font(assets / 'fonts' / (name + '.woff'))
    file.flavor = None
    buf = BytesIO()
    file.save(buf)
    buf.seek(0)
    pdfmetrics.registerFont(TTFont(key,buf))

ink = '#0A1933'
body = '#253654'
blue = '#1455A6'
rule = '#D2DEED'
w, h = A4
left, right = 39, w - 39

def render(lang):
    es = lang == 'es'
    path = assets / ('Juan-Vasquez-' + lang.upper() + '.pdf')
    c = Canvas(str(path), pagesize=A4, invariant=1)
    c.setTitle(person['fullName'] + ' | ' + ('Currículum' if es else 'Résumé'))
    c.setAuthor(person['fullName'])
    def label(x,y,s,size=10,font='Body',color=body,align='left'):
        c.setFont(font,size)
        c.setFillColor(HexColor(color))
        if align == 'left':
            c.drawString(x,y,s)
        else:
            c.drawRightString(x,y,s)
    def stroke(x1,x2,y,weight,color):
        c.setStrokeColor(HexColor(color))
        c.setLineWidth(weight)
        c.line(x1,y,x2,y)
    def title(y,section):
        label(left,y,section,13.25,'Display',blue)
        start = left+pdfmetrics.stringWidth(section,'Display',13.25)+10
        stroke(start,right,y+4,.65,rule)
        return y-20
    def paragraph(y,s,x=left,size=10.65,leading=14.35):
        parts = []
        for word in s.split():
            if pdfmetrics.stringWidth(' '.join(parts+[word]),'Body',size)>right-x:
                label(x,y,' '.join(parts),size)
                y -= leading
                parts = []
            parts.append(word)
        if parts: label(x,y,' '.join(parts),size)
        return y-leading
    y = h-51
    label(left,y, person['fullName'],23,'Display',ink)
    label(left,y-22,person['role'],12.4,'Bold',blue)
    label(left,y-44,person['location'])
    email = person['email']
    offset = left + pdfmetrics.stringWidth(person['location'],'Body',10) + 20
    label(offset,y-44,email,10,'Body',blue)
    c.linkURL('mailto:'+email,(offset,y-47,offset+pdfmetrics.stringWidth(email,'Body',10),y-34),relative=0)
    label(right,y-44,'LinkedIn',10,'Bold',blue,'right')
    c.linkURL(person['linkedin'],(right-45,y-47,right,y-34),relative=0)
    y = title(y-74,'Perfil' if es else 'Profile')
    y = paragraph(y,person['summary'][lang])-10
    y = title(y,'Experiencia profesional' if es else 'Work experience')
    for job in data['work']:
        label(left,y,job['title'][lang]+'  ·  '+job['org'],11.6,'Bold',ink)
        label(right,y,job['period'][lang],9.6,'Bold',blue,'right')
        y-=17
        for bullet in ([job['cv']] if 'cv' in job else job['details']):
            label(left+1,y,'•',10,'Bold',blue)
            y=paragraph(y,bullet[lang],left+12)-2.2
        y-=9
    y = title(y-1, 'Formación' if es else 'Education')
    for entry in data['education']:
        label(left,y,entry['title'][lang]+'  ·  '+entry['org'],10.6,'Body',ink)
        label(right,y,entry['period'][lang],9.5,'Bold',blue,'right')
        y-=18
    y = title(y-12,'Habilidades técnicas' if es else 'Technical skills')
    for skill in data['skills']:
        label(left,y,skill['title'][lang],10.3,'Bold',ink)
        y=paragraph(y,skill['list'][lang],left+113,10.2,14.5)-3
    y = title(y-12, 'Idiomas' if es else 'Languages')
    label(left,y,data['languages'][lang],10.5)
    print(path.name,round(y,1),'pt de margen inferior')
    if y<28:
        raise ValueError('El contenido excede una página. Reduce los textos o adapta el diseño.')
    c.showPage()
    c.save()

for language in ('es','en'):
    render(language)
