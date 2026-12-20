from comparisons import rows,link
from datetime import date

def panel(title,desc,alt,parts,file,caption):
 return (f'<div class="atlas"><h3>{title}</h3><p>{desc}</p>'
         f'<svg role="img" aria-label="{alt}" viewBox="0 0 480 210" style="width:100%;height:auto;font:15px system-ui;fill:#163936">'
         +''.join(parts)+'</svg><p>'+caption+'</p>'+link(file)+'</div>')

def follow(i):
 if i=="ART-10":return teniers()
 if i=='SEA-10':
  f='ship-days.csv'
  a=[f'<text x="0" y="{20+21*j}">{c}</text>' for j,c in enumerate('ABCDEFGH')]
  for r in rows(f):
   x=28+15*((date.fromisoformat(r['date'])-date(1783,6,8)).days)
   y=15+21*(ord(r['log'])-65)
   fill='#b94219' if int(r['haze_or_mist']) else 'none'
   a.append(f'<circle cx="{x}" cy="{y}" r="5" fill="{fill}" stroke="#495e58"><title>Log {r["log"]} · {r["date"]}</title></circle>')
  a.append('<text x="21" y="198">8 Jun</text><text x="196" y="198">20 Jun</text><text x="373" y="198">2 Jul</text><path d="M388 173v10" stroke="#163936"/>')
  return panel('Five ships on the same day','Each row follows one logbook after excluding entries that report rain. A solid dot means haze, mist or fog. A hollow dot means none of those words appeared. A gap means there was no qualifying comparison.','Five of five logs on 2 July mention poor visibility. In the full month 27 of 62 matched entries do.',a,f,'On 2 July all five logs with a match mention haze or mist. The two farthest ships were about 2,175 km apart. Only 30 days in the other 20 summers had at least five eligible logs before matching. None had five mentions on one day. I picked this date after reading the results. Sailors could easily have been describing ordinary fog.')
 if i=='SKY-04':
  f='infrared-seasons.csv'
  a=['<text x="0" y="16">Dimming in thousandths of a magnitude</text>']
  for j,r in enumerate(t for t in rows(f) if t['window_half_width_cycles']=='0.035'):
   x=6+29*j
   v=float(r['difference_mag'])*1000
   c='#12655c' if int(r['inside'])>1 else '#aa491f'
   a.append(f'<rect x="{x}" y="{168-v*1.35}" width="19" height="{v*1.35}" fill="{c}"/><text x="{x+9}" y="{162-v*1.35}" text-anchor="middle">{v:.0f}</text>')
  a.append('<text x="4" y="194">Earliest season</text><text x="470" y="194" text-anchor="end">Latest</text>')
  return panel('Does it repeat across seasons?','I compared median infrared brightness inside and outside the predicted dips separately for each observing season with both kinds of measurement. Taller bars mean more dimming. Orange marks seasons with just one point inside a dip.','All 16 seasons show dimming. Twelve have only one measurement inside a dip.',a,f,'The middle value across seasons is 0.051 magnitudes. Each season counts once, however often the telescope visited. The signal persists with a wider or narrower timing window. A close blend could still produce it.')
 if i=='AST-07':
  f='recovery.csv'
  a=[]
  for j,r in enumerate(rows(f)):
   y=5+34*j
   n=int(r['recovered'])
   a.append(f'<text x="0" y="{y+16}">{r["band"]} · {r["magnitude"]}</text><rect x="76" y="{y}" width="318" height="19" fill="#ddd9cd"/><rect x="76" y="{y}" width="{5.3*n}" height="19" fill="#12655c"/><text x="406" y="{y+16}">{n} / 60</text>')
  return panel('What would we have seen?','For a second candidate I combined four images in green light and three in red, shifting each to follow the predicted motion. I then tested artificial moving objects on clean patches of sky. Higher magnitudes mean fainter objects.','The green stack recovers 58, 7 and zero of 60 objects as they get fainter. The red stack recovers 26, 2 and zero.',a,f,'At the expected green magnitude of 24.5 to 25, only seven of 60 tests passed at the bright end and none at the faint end. Even these tests favour clear sky. Neither night supplies a reliable new position.')
 return ''

def teniers():
 from html import escape
 data=rows('teniers.csv')
 art=[r for r in data if r['role']=='depicted']
 good=sum(r['located']=='True' for r in art)
 other=[r for r in data if r['role']=='decoy']
 false=sum(r['located']=='True' for r in other)
 art.sort(key=lambda r:(r['q']=='Q23922',r['located']=='True',float(r['ncc_gain'])),reverse=True)
 options=''.join(f"""<option data-q="{r['q']}" value="{r['ncc_box']}">{escape(r['label'])} · {'passed' if r['located']=='True' else 'below threshold'}</option>""" for r in art)
 return f"""<div class="atlas"><h3>Try a second wall</h3>
 <p>David Teniers the Younger painted the Archduke’s collection in miniature. Could the same two tests locate paintings here? They agreed on {good} of {len(art)} listed works. The strongest proposal had six matching features. It needed eight before the overlap test could matter. None of the {len(other)} comparison pictures passed.</p>
 <p>Start with Titian’s <em>Woman with a Mirror</em>. The two rectangles overlap by 73%, but only six features line up. This is one of four plausible locations in a visual review. I kept the original threshold so the comparison with Morse stays fair.</p>
 <label for="ten-work">Inspect a proposed location</label>
 <select id="ten-work" data-gallery="ten-" style="display:block;width:100%;margin:12px 0;font:inherit;padding:8px">{options}</select>
 <div style="position:relative"><img style="position:static;display:block;width:100%;height:auto" src="../plates/teniers.jpg" alt="The archduke and his guests in a room lined with framed paintings"><span id="ten-outline" style="position:absolute;border:2px solid white;box-shadow:0 0 0 2px #e94807"></span></div>
 <div class="split"><svg id="ten-detail" role="img" style="width:100%;height:220px;background:#1a2828"><image href="../plates/teniers.jpg" width="2953" height="2385"/></svg><p>The thumbnail search always picks a rectangle, even for a poor match. Check it against the <a id="ten-original" href="https://www.wikidata.org/wiki/{art[0]['q']}">catalogued picture ↗</a>. A pass requires at least eight matching features and at least 50% overlap measured against the combined area of the two boxes.</p></div>
 <p class="credit">David Teniers the Younger, <a href="https://commons.wikimedia.org/wiki/File:Teniers-galeria-prado.jpg">Archduke Leopold Wilhelm in his Gallery</a>. Museo Nacional del Prado. Public domain via Wikimedia Commons.</p>"""+link('teniers.csv')+'</div>'
