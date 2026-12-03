from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

OUT = Path(__file__).parent / 'figuras'
OUT.mkdir(exist_ok=True)
BG = '#FFFFFF'
INK = '#202020'
MUTED = '#646464'
ACCENT = '#E65020'
PALE = '#FFF0E9'
GRAY = '#D3D3D3'
FONT = 'C:/Windows/Fonts/arial.ttf'
BOLD = 'C:/Windows/Fonts/arialbd.ttf'

def f(size, bold=False):
    return ImageFont.truetype(BOLD if bold else FONT, size)

def canvas(w=1500, h=850):
    im = Image.new('RGB', (w,h), BG)
    return im, ImageDraw.Draw(im)

def save(im, name):
    im.save(OUT / name, optimize=True)

im,d = canvas(1500,620)
d.text((90,55),'O peso das franquias no topo europeu',font=f(48,True),fill=INK)
d.text((90,118),'20 filmes de maior público nos cinemas europeus em 2025',font=f(28),fill=MUTED)
d.rounded_rectangle((90,225,1290,325),radius=18,fill='#F2F2F2')
d.rounded_rectangle((90,225,1050,325),radius=18,fill=ACCENT)
d.rectangle((1030,225,1050,325),fill=ACCENT)
d.text((90,350),'16 de franquias',font=f(37,True),fill=ACCENT)
d.text((1070,350),'4 outros',font=f(37,True),fill=INK)
d.text((90,450),'Os 20 títulos reuniram 35% das entradas europeias.',font=f(28),fill=INK)
d.text((90,535),'Fonte: Observatório Europeu do Audiovisual, FOCUS 2026. Recorte: top 20.',font=f(20),fill=MUTED)
save(im,'franquias_europa_2025.png')

im,d = canvas(1600,1150)
d.text((80,55),'Custo publicado e bilheteria bruta',font=f(48,True),fill=INK)
d.text((80,120),'Cinco filmes  |  valores em US$ milhões',font=f(27),fill=MUTED)
names=[('Fast X',340,727.7),('Madame Web',80,100.3),('Across the Spider-Verse',125,690.8),('O Gato de Botas 2',110,486.2),('Branca de Neve',269.4,205.7)]
scale=790/800
for i,(name,budget,gross) in enumerate(names):
    y=215+i*165
    d.text((80,y-6),name,font=f(27,True),fill=INK)
    x=460
    d.rounded_rectangle((x,y,x+budget*scale,y+43),radius=10,fill=ACCENT)
    if name=='Across the Spider-Verse':
        d.rectangle((x+100*scale,y,x+150*scale,y+43),outline=ACCENT,width=5)
        d.text((x+150*scale+14,y+5),'100–150',font=f(24,True),fill=ACCENT)
    else:
        d.text((x+budget*scale+14,y+5),f'{budget:g}',font=f(24,True),fill=ACCENT)
    d.rounded_rectangle((x,y+56,x+gross*scale,y+99),radius=10,fill='#777777')
    d.text((x+gross*scale+14,y+61),f'{gross:.1f}',font=f(24,True),fill=INK)
d.rectangle((80,1060,118,1093),fill=ACCENT)
d.text((130,1059),'Custo de produção publicado',font=f(23),fill=INK)
d.rectangle((590,1060,628,1093),fill='#777777')
d.text((640,1059),'Bilheteria mundial bruta',font=f(23),fill=INK)
save(im,'orcamentos_bilheterias.png')

im,d = canvas(1500,820)
d.text((80,48),'A performance passa por mais mãos',font=f(47,True),fill=INK)
rows=[('Voz','Animação quadro a quadro','Personagem'),('Atuação filmada como referência','Interpretação dos animadores','Personagem'),('Captura de performance','Seleção e refinamento','Personagem')]
for i,row in enumerate(rows):
    y=175+i*195
    d.rounded_rectangle((80,y,460,y+120),radius=18,fill=PALE,outline=ACCENT,width=3)
    d.rounded_rectangle((575,y,1000,y+120),radius=18,fill='#F4F4F4',outline='#A0A0A0',width=3)
    d.rounded_rectangle((1120,y,1430,y+120),radius=18,fill='#F4F4F4',outline='#A0A0A0',width=3)
    for txt,x1,x2 in zip(row,(80,575,1120),(460,1000,1430)):
        box=d.textbbox((0,0),txt,font=f(26,True))
        d.text(((x1+x2-(box[2]-box[0]))/2,y+44),txt,font=f(26,True),fill=INK)
    d.line((477,y+60,553,y+60),fill=ACCENT,width=8)
    d.polygon([(553,y+60),(534,y+48),(534,y+72)],fill=ACCENT)
    d.line((1017,y+60,1098,y+60),fill=ACCENT,width=8)
    d.polygon([(1098,y+60),(1079,y+48),(1079,y+72)],fill=ACCENT)
save(im,'caminhos_performance.png')

im,d = canvas(1500,850)
d.text((80,50),'Quatro camadas de um mundo persistente',font=f(43,True),fill=INK)
layers=[('1  Sentido','Por que vale voltar a esse universo?'),('2  Regras','O que é possível e o que tem consequência?'),('3  Representação','Como vemos e ouvimos pessoas, lugares e ações?'),('4  Produção','Como guardar, adaptar e continuar o trabalho?')]
for i,(label,desc) in enumerate(layers):
    y=158+i*165
    fill=PALE if i%2==0 else '#F3F3F3'
    d.rounded_rectangle((90,y,1410,y+135),radius=19,fill=fill,outline='#DADADA',width=2)
    d.text((130,y+20),label,font=f(35,True),fill=ACCENT)
    d.text((130,y+73),desc,font=f(28),fill=INK)
save(im,'camadas_mundo.png')

print('4 figuras criadas em',OUT)
