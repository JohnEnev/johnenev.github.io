import csv,json
from html import escape
from pathlib import Path
from atlas import bars,chain,photos
from comparisons import rows,link
def wind():
 data=json.dumps(rows('winds.csv')).replace('<',r'\u003c')
 return f"""<div class="reading" id="wind"><h3>Which way was the wind blowing?</h3>
 <p>Move through 92 days in 1783. Orange dots mark reports of haze, mist or fog. Hollow dots mark logs without those reports. White arrows point <b>where the wind blew</b>. Select a ship in the table to highlight it.</p>
 <div class="windControls"><button id="wind-play">Play</button><output id="wind-label" for="wind-date"></output><button id="wind-reset">2 July</button></div>
 <input type="range" min="0" max="91" value="62" id="wind-date" aria-label="Day from May to July 1783">
 <svg viewBox="0 0 650 440" role="img" aria-label="Ship observations in the North Atlantic, listed in the table below"><image href="../plates/atlantic.svg" width="650" height="440"/><g stroke="#d1ede0" stroke-dasharray="4 7" opacity=".54"><path d="M299 0v440M429 0v440"/></g>
 <g fill="#e1edeb" style="font:19px system-ui"><text x="275" y="426">40°W</text><text x="405" y="426">20°W</text><text x="457" y="57">Laki</text></g><circle cx="440.5" cy="59.3" r="6" fill="#ff8458" stroke="#fff"/><g id="wind-layer"></g></svg>
 <table><thead><tr><th>Ship</th><th>Report</th><th>Wind from</th><th>m/s</th></tr></thead><tbody id="wind-body"></tbody></table>
 <p>Bearings give the direction the wind <b>came from</b>, clockwise from north. The ± values estimate uncertainty. A dash means no speed estimate. Ship dates can differ from civil dates by a day. Some positions overlap.</p>
 <p>On 2 July, Arend and Ceres both recorded fog but the winds came from quite different directions. Prince Rupert reported calm. These surface winds cannot trace a cloud high in the atmosphere.</p>
 <h3>One ocean, two different results</h3>
 {bars([('East of 20°W · 1783',100*57/98,'57 of 98'),('East · other summers',20,'20% median'),('West of 40°W · 1783',100*24/76,'24 of 76'),('West · other summers',26,'26% median')],100)}
 <p>This wider comparison counts ship-days from 8 June through 31 July, including wet weather. It covers a larger area and a longer period than the first test. Only the eastern share stood above every comparison summer.</p>
 <p class="credit">CLIWOC 2.1 · Coastlines from <a href="https://www.naturalearthdata.com/downloads/110m-physical-vectors/110m-land/">Natural Earth</a> · 1:110m</p>{link('winds.csv')}</div>
 <script type="application/json" id="wind-data">{data}</script><script defer src="../winds.js"></script>"""
def fieldwork(i):
 if i=="ART-10":return paintings()+recovered()
 if i=="ART-11":return rembrandt()+falsematch()+rooms()
 if i=="SKY-04":return eclipse()
 if i in ("AUD-01","RAD-02","OCE-03"):return measured(i)
 if i=="HIS-05":return letters()
 if i=='SEA-10':return wind()
 return ''

def letters():
 out='<div class="reading"><h3>How good is a reply as a clue?</h3>'
 out+=bars([('Explicit reply wording',100*14/31,'14 of 31'),('No such wording',100*45/170,'45 of 170'),('Dates shifted · average',20.3,'20.3%')],100)
 out+='<p>In the Sand and Flaubert comparison, a nearby letter from the other writer was more common when the text sounded like a reply. Even then, fewer than half had a match within two weeks.</p><h3>Eight leads to follow</h3><p>Open any entry to read the inferred subject and see the auction source. The date ranges are estimates for the earlier letter. The linked text describes the surviving side of the exchange.</p>'
 for a in rows('letters.csv'):
  r={k:escape(v) for k,v in a.items()}
  out+=f"""<details class="record"><summary>{r['missing_letter_from']} → {r['missing_letter_to']}<br><span>{r['probable_date_of_missing_letter']}</span></summary><p>{r['subject']}</p><a href="{r['data_link']}">{r['sale_lot'].replace(';',',')} ↗</a></details>"""
 return out+link('letters.csv')+'</div>'

def eclipse():
 r=rows('eclipse.csv')
 def x(a):return 270+25*float(a['hours'])
 def y(v):return 52-28*float(v)
 def curve(name,color):
  pts=' '.join(f'{x(a):.1f},{y(a[name]):.1f}' for a in r)
  return f'<polyline class="{name}" points="{pts}" stroke="{color}" stroke-width="2.6" fill="none"/>'
 pts=''.join(f'<circle cx="{x(a):.1f}" cy="{y(a["flux_pct"]):.1f}" r="1.6" fill="#144d50" opacity=".47"/>' for a in r)
 grid=''.join(f'<path d="M66 {y(v)}h408" stroke="#bbcfc5"/><text x="54" y="{y(v)+5}" text-anchor="end">{v}%</text>' for v in [0,-2,-4,-6])
 grid+=''.join(f'<text x="{270+25*v}" y="253" text-anchor="middle">{v} h</text>' for v in [-8,-4,0,4,8])
 return f"""<div class="reading" id="eclipse"><h3>One eclipse or two?</h3>
 <p>Imagine two equally bright stars. Each time one crosses the other, we see a dip. The next dip comes halfway around the orbit. A darker companion could give us just one visible dip per orbit.</p>
 <fieldset><legend>Compare the fitted curves</legend>
 <label><input type="radio" name="model" checked id="twin">Two similar stars · 2.712 days</label>
 <label><input type="radio" name="model" id="dark">Dark companion · 1.356 days</label>
 <svg role="img" aria-label="Sector 60 TESS observations aligned on the middle of the dip. Both models trace nearly the same curve." viewBox="0 0 500 270">{grid}{pts}{curve('model_2P_twin','#bb4518')}{curve('model_P_dark','#6345a3')}</svg></fieldset>
 <p>The dots show {len(r):,} brightness readings from TESS sector 60, lined up by hours from the centre of a dip. Switch models and the line barely moves. These processed measurements reach about 5% below the local baseline. Earlier measurements using a different aperture gave about 4%.</p>
 <p>In the simplest fits, the two-star orbit tilts about 77° from face-on, while the dark-companion model gives about 61°. Light from another source changes both estimates. In a circular orbit the dark object would have to be large, nearly invisible and exert little tidal pull. The two-star interpretation fits these constraints more naturally. The curve alone cannot give a reliable companion mass.</p>{link('eclipse.csv')}</div>"""

def measured(i):
 import math
 f,title,desc,first,second,xt,yt={
  'OCE-03':('clock.csv','What if the clock is off by an hour?','Green dots use a seven-hour correction. Orange dots use six or eight hours for the same sighting. Each horizontal step multiplies the distance by ten. The final four points come from an additional afternoon check.','seven_hours_m','comparison_m','Distance to the ship’s track','Sighting'),
  'AUD-01':('sounds.csv','Listen backwards as a check','Each pair compares the strongest similarity to the sound in a six-hour recording, played forward in green and backwards in orange. Scores can look quite high either way. No window passed the complete test.','strongest_forward','strongest_reversed','Peak similarity score','File'),
  'RAD-02':('launches.csv','Leave out one launch','Each row omits one of the twelve flights. Green shows the main calculation and orange shows the stricter version. Every estimate is negative, but the size depends on the rule.','main_percent','strict_percent','Change in radio reports','Flight')
 }[i]
 d=rows(f)
 if i=='RAD-02':d=d[1:]
 if i=='OCE-03':
  ticks=[(10,'10 m'),(100,'100 m'),(1000,'1 km'),(10000,'10 km')]
  def x(v):return 65+(math.log10(v)-.68)*105
 elif i=='AUD-01':
  ticks=[(a/10,str(a/10)) for a in range(2,9,2)]
  def x(v):return 65+(v-.2)*620
 else:
  ticks=[(v,str(v)+'%') for v in range(-20,1,5)]
  def x(v):return 65+(v+20)*18.7
 g=''
 for value,txt in ticks:g+=f'<path d="M{x(value)} 16v248" stroke="#bdcfc6"/><text x="{x(value)}" y="286" text-anchor="middle">{txt}</text>'
 for j,r in enumerate(d):
  a,b=[x(float(r[t])) for t in (first,second)]
  y=20+j*236/(len(d)-1)
  radius=2.4 if len(d)>15 else 5
  g+=f'<path d="M{a} {y}H{b}" stroke="#88a69a"/><circle cx="{a}" cy="{y}" r="{radius}" fill="#12655c"/><circle cx="{b}" cy="{y}" r="{radius}" fill="#bc4413"/>'
  if len(d)<16 or j%11==0:g+=f'<text x="35" y="{y+5}" text-anchor="end">{j+1}</text>'
 return f'<div class="reading measure"><h3>{title}</h3><svg viewBox="0 0 480 334" role="img" aria-label="{yt} number against {xt}">{g}<text x="248" y="322" text-anchor="middle">{xt}</text></svg><p>{desc}</p>{link(f)}</div>'

def rooms():
 return """<div class="reading"><h3>Turn around in the exhibition room</h3>
 <p>Switch between the two views. The opening to the back room and the shape of the seat help orient you. Open either photograph to inspect the small frames.</p>
 <div class="room"><input id="leftroom" name="wall" type="radio" checked><label for="leftroom">Left wall</label>
 <input id="rightroom" name="wall" type="radio"><label for="rightroom">Right wall</label>"""+photos(('reckers1441.jpg','Left wall of the Redon exhibition at Reckers in Rotterdam','Rijksmuseum · RP-F-00-1441 · May 1907'))+photos(('reckers1442.jpg','Right wall and doorway of the same exhibition','Rijksmuseum · RP-F-00-1442 · May 1907'))+"""</div>
 <h3>How small is too small?</h3>"""+bars([('Inserted copies · 95 pixels wide',70,'7 of 10'),('Inserted copies · 170 pixels wide',100,'10 of 10')],100)+"""<p>Ten works were placed digitally into a small test area at each size. Three escaped detection at the smaller size. The real photographs add glare and angled frames. All 140 real comparisons fell short, which leaves open whether any of the works were there.</p>"""+link('redon-scores.csv')+link('redon-controls.csv')+'</div>'
def paintings():
 opts=''
 for a in rows('geest.csv'):
  opts+=f"""<option data-q="{a['q']}" value="{a['corners']}">{escape(a['title'])}</option>"""
 return f"""<div class="reading"><h3>Stand in front of a tilted painting</h3>
 <p>In Willem van Haecht’s gallery, a frame seen from the side can look like a trapezoid. The new comparison straightens it before checking details against other paintings. Pick a title to see the proposed corners.</p>
 <label for="geest">Explore ten suggested matches</label><select id="geest">{opts}</select>
 <svg role="img" aria-label="Van Haecht’s gallery with the selected picture outlined" viewBox="0 0 3840 2791"><image href="../plates/geest.jpg" width="3840" height="2791"/><polygon id="workshape" fill="none" stroke="#ffb355" stroke-width="14" style="filter:drop-shadow(0 0 8px #000)"/></svg>
 <div class="split"><svg id="closeup" role="img" aria-label="Detail of selected painting" style="height:230px;background:#133638"><image href="../plates/geest.jpg" width="3840" height="2791"/></svg><p>Compare the detail with the <a id="paintingref" href="https://www.wikidata.org/wiki/Q25991575">catalogued picture ↗</a>. A match can identify a design even when another version of it existed.</p></div>
 <p class="credit">Willem van Haecht, <a href="../plates/geest.jpg">The Gallery of Cornelis van der Geest</a>, 1628 · Rubenshuis · public domain via Wikimedia Commons</p>
 {bars([('Cornelis van der Geest',100*10/14,'10 of 14'),('Apelles',100*5/6,'5 of 6'),('Van Dyck',50,'2 of 4'),('Zoffany · Tribuna',100*13/18,'13 of 18')],100)}
 <p>These are shares of the listed works tested in each picture. Some images were unavailable and some compositions recur. None of the 158 comparisons with works outside those lists passed. The catalogue lists may be incomplete. The earlier tests below used a different rule.</p>{link('geest.csv')}</div><script src="../geest.js" defer></script>"""

def recovered():
 return """<div class="reading"><h3>Two originals lost, two pictures still visible</h3>
 <p>I started with surviving copies, then searched the wall without giving the program a location. Open the image to inspect the two outlines.</p>"""+photos(('lost_fig_location.jpg','Two frames outlined on the rear and right walls of the gallery','Van Haecht · positions 13 and 38 in the published key'),('lost_fig_pairs.jpg','Gallery details paired with surviving copies of the portrait called Paracelsus and Woman Bathing','Left pair · Louvre copy. Right pair · Fogg Museum copy. Public-domain works via Wikimedia Commons.'))+"""<p>On the left, compare the cap and the hands near the open book. The background differs. On the right, compare the positions of the figures. Both locations agree with a published guide, so the search recovered known identifications.</p>
 <h3>Would the computer pick them again?</h3>"""+bars([('Van Eyck · Woman Bathing',4,'4 of 5'),('Massys · “Paracelsus”',1,'1 of 5')],5)+"""<p>The bars show repeated runs of the feature test, a different method from the search above. Small changes in how it looked up features changed the answer. That makes a single match a starting point for inspection.</p></div>"""

def rembrandt():
 return """<div class="reading hunt"><h3>Can you spot the Rembrandt?</h3>
 <p>Look at the dark frames in this old museum photograph. Which one contains the couple in <em>The Jewish Bride</em>? Open the photograph for a closer look, or reveal the location that the computer chose.</p>
 <input type="checkbox" id="show-bride"><label for="show-bride">Reveal the frame and compare</label>
 <a href="../plates/room5837.jpg"><svg role="img" aria-label="Rijksmuseum gallery photograph RP-F-00-5837 with an optional outline around the Rembrandt" viewBox="0 0 3500 2748"><image href="../plates/room5837.jpg" width="3500" height="2748"/><polygon points="1802,1083 2235,1063 2254,1501 1821,1468" fill="none" stroke="#ffac59" stroke-width="21"/></svg></a>
 <div class="answer"><div class="photos count2"><figure><svg role="img" aria-label="Enlarged frame in the historical photograph" viewBox="1750 1020 560 520"><image href="../plates/room5837.jpg" width="3500" height="2748"/></svg><figcaption>Rijksmuseum · RP-F-00-5837</figcaption></figure><figure><a href="../plates/bride.jpg"><img src="../plates/bride.jpg" alt="Rembrandt’s Isaac and Rebecca in colour"></a><figcaption>Rembrandt · SK-C-216</figcaption></figure></div>
 <p>Compare the way one figure leans towards the other and where their hands meet. The museum already documents this painting on loan from the City of Amsterdam. Recognising it here is a check on the search method.</p></div>
 <p class="credit">Rijksmuseum · public domain. The photograph is dated around 1920–1950. It could have been taken after 1940, so I kept it separate from the dated 1907 test.</p></div>"""

def falsematch():
 return '<div class="reading"><h3>How the search got fooled</h3>'+photos(('wall5833.jpg','A tilted rectangle crossing several objects in a museum room','Rijksmuseum · RP-F-00-5833 · public domain, outline added'))+'<p>This outline passed the scoring rule for <em>Meadow Landscape with Cattle</em>. It cuts across the room instead of following a single frame. Only two details aligned, compared with 65 for the Rembrandt. The museum also records the landscape as a 1965 gift, later than the date range of the photograph.</p></div>'
