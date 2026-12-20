import csv,json
from html import escape
from pathlib import Path
def rows(file):
 with (Path(__file__).parent/'evidence'/file).open() as f:return list(csv.DictReader(f))
def link(file):return f'<div class="downloads"><a download href="../evidence/{file}">↓ {file}</a></div>'
def plot(vals,labels,unit,alt):
 low=min(0,min(vals));high=max(vals);scale=202/(high-low);zero=14+high*scale
 step=552/len(vals)
 s=f'<svg style="width:100%;height:auto;display:block;font:19px system-ui" role="img" aria-label="{alt}" viewBox="0 0 640 258">'
 for v,y in [(low,216),(high,14)]:
  s+=f'<text x="0" y="{y+7}">{v:.0f}{unit}</text>'
 for j,v in enumerate(vals):
  x=78+step*j
  c='#bd461c' if v<0 or labels[j]=='1783' else '#12655c'
  s+=f'<rect x="{x}" y="{zero-max(0,v)*scale}" width="{step*.78}" height="{abs(v)*scale}" fill="{c}"><title>{labels[j]} · {v:.1f}{unit}</title></rect>'
  if j in (0,len(vals)//2,len(vals)-1):s+=f'<text x="{x+step*.39}" y="248" text-anchor="middle">{labels[j]}</text>'
 return s+f'<path d="M75 {zero}h555" stroke="#354e4a"/></svg>'
def comparison(i):
 if i=='SEA-05':
  pts=' '.join(f"{320+float(r['along_m']):.1f},{163-float(r['local_nT'])*19:.1f}" for r in rows('magnetometer.csv'))
  return '<h3>Passing within twelve metres</h3><p>This is the closest pass in a San Francisco survey. The vertical line marks the nearest approach to the chart position. The shaded band covers the 120 metres used for the test.</p><svg viewBox="0 0 640 275" role="img" aria-label="Local magnetic field residual along a 600 metre survey section. The largest deviation is 6.41 nanoteslas."><rect x="260" y="12" width="120" height="222" fill="#efe1cf"/><path d="M320 12v222M20 163h600" stroke="#985336"/><polyline points="'+pts+'" fill="none" stroke="#12655c" stroke-width="3"/><g font-size="21"><text x="20" y="28">+7 nT</text><text x="20" y="258">−300 m</text><text x="320" y="258" text-anchor="middle">0</text><text x="620" y="258" text-anchor="end">+300 m</text></g></svg><p>The peak was 6.41 nanoteslas above the local baseline. About a quarter of the comparison windows along this line had a deviation at least that large. The distance is measured from the survey track to a chart symbol. The sensor and hull positions may differ.</p>'+link('magnetometer.csv')
 if i=='ART-10':
  options=''.join(f"""<option data-q="{r['q']}" value="{r['ncc_box']}">{escape(r['label'])}</option>""" for r in rows('morse.csv') if r['located']=='True')
  return f"""<h3>Find a painting on the wall</h3><label for="work">Choose a suggested match</label><select style="display:block;width:100%;max-width:100%;margin:12px 0;font:inherit;padding:8px" id="work">{options}</select>
  <div style="position:relative"><img style="position:static;display:block;width:100%;height:auto" src="../plates/morse.jpg" alt="Morse’s painting of the Louvre with dozens of pictures stacked across the wall"><span id="outline" style="position:absolute;border:2px solid #fff;box-shadow:0 0 0 2px #e94807"></span></div>
  <div class="split"><svg id="detail" role="img" style="width:100%;height:220px;background:#1a2828"><image href="../plates/morse.jpg" width="2500" height="1711"/></svg><p>The outline marks the best thumbnail match. The enlarged view includes a little of the wall around it. Compare the pose and the frame with the <a id="original" href="https://www.wikidata.org/wiki/Q12418">catalogued picture ↗</a>.</p></div>
  <p class="credit">Samuel F. B. Morse, <a href="https://commons.wikimedia.org/wiki/File:Gallery_of_the_Louvre_1831-33_Samuel_Morse.jpg">Gallery of the Louvre</a>, 1831–33. Terra Foundation for American Art. Public domain via Wikimedia Commons.</p><script defer src="../morse.js"></script>"""+link('morse.csv')
 if i=='SEA-10':
  rr=[r for r in rows('laki.csv') if r['zone']=='near']
  return '<h3>Thirty days each summer</h3><p>Each bar shows the share of entries mentioning haze, fog or similar conditions from 8 June to 7 July. The orange bar marks the eruption year.</p>'+plot([100*int(r['broad'])/int(r['records']) for r in rr],[r['year'] for r in rr],'%','1783 had the largest share at 39 percent, just above 1773 at 34 percent.')+'<p>Some logs say simply “hazy”. One Dutch entry reports drizzle too. When I compared entries in the same language within 500 km of each position in other years, six of the eight logbooks still came out above their comparison average. Ships on the same route can share the same weather.</p>'+link('laki.csv')
 if i=='GEO-02':
  rr=[r for r in rows('california.csv') if r['band']=='2-8']
  return '<h3>One night changed the answer</h3><p>In Southern California, each bar compares a night with the corresponding day. Green means the detector picked up more test signals at night. Orange means it picked up fewer. The scale is in percentage points.</p>'+plot([float(r['raw_net_diff_pts']) for r in rr],[r['date'][5:].replace('-','/') for r in rr],'','On 18 July 2024, nighttime recovery fell 61.5 points below daytime recovery.')+'<p>On 18 July, a real earthquake set off the detector. It ignored new triggers for 150 seconds, missing every one of the 52 nighttime trials. Keeping all 15 dates gives a seven-point advantage at night, with considerable uncertainty (p = 0.253). Removing that night after seeing the results raises the average to twelve points.</p>'+link('california.csv')
 if i=='SKY-03':
  s='<h3>What happened on quieter days?</h3><p>I kept the flare dates and comparison days with relatively quiet magnetic conditions. Each dot stands for one window. A filled dot means both daylight stations showed a larger direction change at the test time than in four nearby time windows.</p>'
  for title,n,k in [('Flare windows',17,11),('Comparison windows',58,5)]:
   s+=f'<strong>{title} · {k} of {n}</strong><div aria-hidden="true" style="display:grid;grid-template-columns:repeat(15,1fr);gap:4px;max-width:400px;margin:12px 0 22px">'+''.join(f'<span style="display:block;border-radius:100%;aspect-ratio:1;border:1px solid #12655c;background:{("#12655c" if j<k else "transparent")}"></span>' for j in range(n))+'</div>'
  return s+'<p>Comparison windows were one or two weeks either side at the same clock time. Giving each flare equal weight, the difference was 54 percentage points. These are sensitive instruments. A handheld compass might show no visible change.</p>'+link('flare-windows.csv')
 if i=='HIS-04':
  return """<h3>A phrase worth searching</h3><blockquote lang="fr">les élucubrations du grand Alexandre</blockquote><p>Roughly, “the ramblings of the great Alexandre”. This phrase comes from the auction description. It gives us a search term more distinctive than the writer’s surname.</p><p>In the 1864 issues of <em>Le Mercure aptésien</em>, I’d start with <em>élucubrations</em>, then try <em>bibliothèque</em> and <em>Dumas</em>. The national library lists the paper under JO-1106. A dated column could narrow down when he wrote back.</p>"""
 return ''
