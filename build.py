"""Build the static field notes with Python 3. No network or dependencies."""
from pathlib import Path
from html import escape as h
from gallery import gallery as original_gallery
from follow import follow
from atlas import atlas
from fieldwork import fieldwork
def gallery(i):return fieldwork(i)+original_gallery(i)+follow(i)+atlas(i)
import csv,json,statistics,math,re
from collections import defaultdict
root=Path(__file__).resolve().parent
def read(n):return (root/n).read_text()
def save(n,s):(root/n).write_text(s+'\n')
(root/'notes').mkdir(exist_ok=True)
data=json.loads(read('projects.json'))
labels={'Published':'Published','Ready':'In progress','Waiting':'Awaiting review','Blocked':'Missing evidence','Parked':'On hold','Closed':'Closed'}
fields={'Sky & space':'AST LEN LUN EXO MET MAR SKY','History & art':'HIS ART SEA ARC FAM','Oceans & wildlife':'OCE BIO INV AUD','Earth & atmosphere':'GEO RAD'}
def area(i):return next(k for k,a in fields.items() if i[:3] in a.split())
def shell(title,s,sub=False,desc='John Enevoldsen’s independent research notebook.'):
 p='../' if sub else ''
 return f"""<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{h(title)} · John Enevoldsen</title><meta name="description" content="{h(desc)}"><link rel="stylesheet" href="{p}home.css?v=20b"><link rel="stylesheet" href="{p}notes.css?v=20b"><link rel="stylesheet" href="{p}gallery.css"><link rel="stylesheet" href="{p}atlas.css"></head>
<body><header><a class="brand" href="{p}index.html"><i></i>John Enevoldsen</a><nav><a href="{p}index.html#projects">Projects</a><a href="{p}ideas.html">20 ideas</a><a href="{p}about.html">About & contact</a><a href="https://github.com/JohnEnev">GitHub ↗</a></nav></header>
<main>{s}</main><footer><a href="{p}index.html">John Enevoldsen · Field notes</a><a href="{p}about.html#sources">Source guide</a><a href="#">Back to top ↑</a></footer></body></html>"""
def pub(v,p):
 date,title,url=v['pub']
 return f'<a class="output" href="{h(url if p else url.removeprefix("../"))}"><small>Published · {date}</small><strong>{h(title)} ↗</strong></a>'
def download(names):
 return '<div class="downloads">'+''.join(f'<a href="../evidence/{x}" download>↓ {x}</a>' for x in names)+'</div>'
def svg(txt,alt):return f'<svg viewBox="0 0 640 274" role="img" aria-label="{alt}">{txt}</svg>'
def metric(label,value):
 m=re.fullmatch(r'([\d,]+) (?:of|/) ([\d,]+)',value)
 bar=''
 if m:
  n,total=[int(x.replace(',','')) for x in m.groups()]
  bar=f'<meter aria-label="{h(label)}" min="0" max="{total}" value="{n}"></meter>'
 return f'<div><dt>{h(label)}{bar}</dt><dd>{h(value)}</dd></div>'
def chart(i):
 if i in ['AST-03','AST-04']:
  a='W120' if i=='AST-04' else 'W133'
  pics=''.join(f'<a href="../fieldnotes/index.html#{a}-{j+1}"><img alt="{a} exposure {j+1}" src="../fieldnotes/{a}-{j}.png">{j+1:02d}</a>' for j in range(6))
  return f'<h3>Six views of {a}</h3><div class="strip">{pics}</div><p>Follow the faint point up and to the right. Select any frame to open the viewer. The CSV lists each exposure and the predicted position as percentages from the left and top edges.</p>'+download([a+'.csv'])
 if i=='SKY-04':
  s='<h3>When the light fades</h3><p>Each dot is one infrared measurement. I lined up different nights by where they fall in the 1.356-day cycle. Lower dots mean fainter light. The shaded band marks the dip predicted from TESS.</p>'
  for b in ['w1','w2']:
   pts=[list(map(float,x)) for x in list(csv.reader(read('evidence/'+b+'.csv').splitlines()))[1:]]
   m=max(.08,math.ceil(max(abs(x[1]) for x in pts)*20)/20)
   txt='<rect x="321" y="12" width="39" height="215" fill="#ffe2cb"/>'
   for a in [-m,0,m]:
    y=120+105*a/m
    txt+=f'<path d="M66 {y}h550" stroke="#bfd1c8"/><text x="54" y="{y+6}" text-anchor="end">{a:+.2f}</text>'
   for _,dm,_,phase in pts:
    color='#c5410b' if abs(phase)<.035 else '#115855'
    txt+=f'<circle cx="{341+550*phase:.1f}" cy="{120+105*dm/m:.1f}" r="3.6" fill="{color}" opacity=".72"><title>{dm:+.3f} mag at phase {phase:.3f}</title></circle>'
   txt+='<text x="65" y="260">−½ cycle</text><text x="341" y="260" text-anchor="middle">Predicted centre</text><text x="618" y="260" text-anchor="end">+½ cycle</text>'
   s+=f'<details {"open" if b=="w1" else ""}><summary>{b.upper()} · {len(pts)} measurements · change in magnitude</summary>'+svg(txt,'A cluster of faint measurements falls near the predicted dip.')+'</details>'
  return s+"""<p>W1 dims by 0.0415 magnitudes, about 3.75% of the light. The strongest W1 period between 0.4 and 5 days is 1.35615 days using a 2.28-hour dip. W2 dims at the expected time too, but its strongest period is around 3.06 days. Both bands share visits.</p><p>Run period_search.py beside both tables with Python, NumPy and Astropy. Each table gives time in BTJD, the magnitude relative to that season’s median, the season index and the phase predicted from TESS.</p>"""+download(['w1.csv','w2.csv','period_search.py'])
 if i=='GEO-02':
  rows=list(csv.DictReader(read('evidence/trials.csv').splitlines()))
  t=defaultdict(list)
  for x in rows:
   if x['band']=='2-8' and x['K']=='3' and x['mode'] in ['event','sham']:t[(x['utc'],x['mode'],float(x['scale']))].append(int(x['recovered']))
  txt=''
  for y in range(0,101,25):
   Y=220-2*y
   txt+=f'<text x="55" y="{Y+5}" text-anchor="end">{y}%</text><path d="M68 {Y}h545" stroke="#becac6"/>'
  for hour,color in [('6','#116860'),('18','#cd490d')]:
   line=[]
   for n,a in enumerate(sorted(set(x[2] for x in t))):
    f=statistics.mean(t[hour,'event',a])-statistics.mean(t[hour,'sham',a])
    line.append(f'{68+n*45},{220-200*f:.2f}')
   txt+=f'<polyline points="{" ".join(line)}" stroke="{color}" stroke-width="4" fill="none"/>'
  txt+='<text x="68" y="260">0.1%</text><text x="248" y="260">1%</text><text x="428" y="260">10%</text><text x="610" y="260" text-anchor="end">100%</text>'
  return '<h3>How loud must a quake be?</h3><p><b style="color:#116860">Night</b> and <b style="color:#bc410b">day</b> recovery in Washington after subtracting false triggers. Left to right, the same signals grow from one thousandth of their original amplitude to full strength.</p>'+svg(txt,'Night and day detection rates by injected amplitude on a logarithmic scale.')+'<p>Run summarize.py alongside trials.csv with Python and NumPy. The chart uses the 2–8 Hz band with three stations required.</p>'+download(['trials.csv','summarize.py'])
 if i=='ART-08':return '<h3>Inspect the comparison scores</h3><p>The first file includes the two known portraits as controls. The second covers the three additional catalogues. Look at aligned for the number of matching features and area for the share of the crop they cover.</p>'+download(['portrait-scores.csv','extra-scores.csv'])
 if i=='SEA-09':return '<h3>Follow the names back to the reports</h3><p>These are the names that matched in both register editions. The group describes the original report. A repeated name alone tells us little about survival.</p>'+download(['ship-names.csv'])
 return ''
photos=set()
ids=sorted(data)
illustrated=set()
for i,v in data.items():
 s=v['status']
 prev,nxt=ids[ids.index(i)-1],ids[(ids.index(i)+1)%len(ids)]
 meta='Reviewed 21 Dec 2026'
 if s=='Waiting':meta='Awaiting input from '+h(v['review'])+' · review checkpoint '+v['checkpoint']
 elif s=='Published':meta='Published '+v['pub'][0]+' · updated 21 Dec 2026'
 summary=''.join(metric(str(a),str(b)) for a,b in v['stats'])
 logs=''.join(f'<li><small>{h(date)}</small><div>{h(log)}</div></li>' for date,log in v['log'])
 links=''.join(f'<li><a href="{h(u)}">{h(name)} ↗</a></li>' for name,u in v['sources'])
 extra=chart(i)
 plate=gallery(i)
 if '<img' in plate+extra or '<image' in plate+extra:photos.add(i)
 if re.search(r'<(?:svg|canvas|img)\b',plate+extra) or i=='SKY-03':illustrated.add(i)
 anchor='evidence' if plate else 'chart'
 if plate:plate='<section id="evidence" class="plate"><small>Examine the evidence</small>'+plate+'</section><script src="../gallery.js" defer></script>'
 more=pub(v,True) if 'pub' in v else ''
 title=h(v['title'])
 shtml=f"""<section class="intro note {s}"><a class="number" href="../index.html#{i}">← All projects</a><div class="kicker"><small>{i} &nbsp; / &nbsp; {h(area(i))}</small><em>{labels[s]}</em></div><h1>{title}</h1><div class="stamp">{meta}</div>{more}<nav class="note-nav" aria-label="On this page"><a href="#{anchor}">See the evidence</a><a href="#method">Method</a><a href="#log">Research log</a><a href="#sources">Sources</a></nav></section>
<div class="layout"><div><section><small>In plain English</small><p class="lead">{h(v['intro'])}</p><p>{h(v['result'])}</p></section>
{plate}
{read('evidence/'+i.lower()+'-followup.html') if (root/'evidence'/(i.lower()+'-followup.html')).exists() else ''}{('<section class="exhibit" id="chart">'+extra+'</section>') if extra else ''}
<section id="method"><h2>How I tested it</h2><p>{h(v['method'])}</p></section>
<section id="log"><h2>Research log</h2><ol>{logs}</ol></section>
<section class="limit"><small>{'Why I stopped' if s=='Closed' else 'What remains open'}</small><p>{h(v['next'])}</p></section></div>
<aside id="sources"><dl>{summary}</dl><h3>Sources</h3><ul>{links}</ul><a href="../about.html#status">What the status means →</a></aside></div>
<nav class="pager"><a href="{prev}.html">← {prev}</a><a href="../index.html#projects">All projects</a><a href="{nxt}.html">{nxt} →</a></nav>"""
 save('notes/'+i+'.html',shell(v['title'],shtml,True,v['intro']))
cards=''
for i,v in sorted(data.items(),key=lambda x: (x[1]['status']!='Published',x[0])):
 s=v['status'];u='notes/'+i+'.html'
 view=''
 if i in illustrated:
  anchor='evidence' if gallery(i) else 'chart'
  view=f'<a style="margin-right:1.5em" href="{u}#{anchor}">View figures ↓</a>'
 if i=='SEA-01':view='<a style="margin-right:1.5em" href="kobenhavn/">Sail in 3D · EN / DA →</a>'+view
 cards+=f"""<article data-visual="{int(i in photos)}" id="{i}" data-area="{h(area(i))}" class="{s}"><a class="number" href="{u}">{i}</a><h3><a href="{u}">{h(v['title'])}</a></h3><em>{labels[s]}</em>
<div class="story"><p>{h(v['intro'])}</p><p>{h(v['result'])}</p>{view}<a href="{u}">Methods, log & sources →</a>{pub(v,False) if 'pub' in v else ''}</div></article>"""
assert set(ids)==illustrated, set(ids)-illustrated
save('index.html',shell('Field notes',read('home.template').replace('CARDS',cards).replace('COUNT',str(len(data))).replace('FIELDS',''.join(f'<option>{h(a)}</option>' for a in fields)).replace('STATES',''.join(f'<option value="{a}">{b}</option>' for a,b in labels.items()))))
save('projects.js','const rows = '+json.dumps([[i,v['title'],v['status'],v['intro'],v['result']] for i,v in data.items()],ensure_ascii=False,indent=2)+';')
save('about.html',shell('About',read('about.template')))
