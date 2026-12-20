"""Summaries of trials.csv: false-alarm rates, event vs sham recovery, paired day-night date differences (sign-flip)."""
from pathlib import Path
import csv,json,itertools,collections
import numpy as np
Q=Path(__file__).resolve().parent;R=list(csv.DictReader((Q/'trials.csv').open()))
HRS=530/3600  # analysed seconds per window (60-590 s)
def flip(d):
 d=np.asarray(d);
 if len(d)>16:rng=np.random.default_rng(0);null=(rng.choice([-1,1],size=(20000,len(d)))@d)
 else:null=np.asarray(list(itertools.product([-1,1],repeat=len(d))))@d
 return float(np.mean(abs(null)>=abs(d.sum())-1e-9))
out={}
for band in ['4-8','2-8']:
 for st in ['heldout']:
  for K in ['2','3']:
   sel=[r for r in R if r['band']==band and r['set']==st and r['K']==K]
   key=f'{band}Hz/{st}/K{K}';o={}
   nz=[r for r in sel if r['mode']=='noise']
   for h,lab in [('6','night'),('18','day')]:
    x=[int(r['declared']) for r in nz if r['utc']==h]
    o[f'false_alarms_per_hour_{lab}']=round(sum(x)/(len(x)*HRS),2);o[f'noise_windows_with_any_declaration_{lab}']=f'{sum(v>0 for v in x)}/{len(x)}'
    for mode in ['event','sham']:
     y=[r for r in sel if r['mode']==mode and r['utc']==h]
     o[f'{mode}_recovery_{lab}']=round(np.mean([int(r['recovered']) for r in y]),4)
     o[f'{mode}_extra_unmatched_declarations_per_window_{lab}']=round(np.mean([int(r['declared'])-int(r['recovered']) for r in y]),3)
   # recovery curve by scale (event minus sham), pooled over events/offsets/dates
   sc=sorted({float(r['scale']) for r in sel if r['mode']=='event'})
   o['curve_scale']=[round(s,5) for s in sc]
   for h,lab in [('6','night'),('18','day')]:
    for mode in ['event','sham']:
     o[f'curve_{mode}_{lab}']=[round(np.mean([int(r['recovered']) for r in sel if r['mode']==mode and r['utc']==h and float(r['scale'])==s]),3) for s in sc]
   # paired date differences in net recovery (event - sham), night - day
   per=collections.defaultdict(list)
   for r in sel:
    if r['mode'] in('event','sham'):per[(r['month'],r['day']),r['utc'],r['mode']].append(int(r['recovered']))
   dates=sorted({k[0] for k in per});d_ev=[];d_net=[];d_fa=[]
   for dt in dates:
    ev={h:np.mean(per[dt,h,'event']) for h in('6','18')};sh={h:np.mean(per[dt,h,'sham']) for h in('6','18')}
    d_ev.append(ev['6']-ev['18']);d_net.append((ev['6']-sh['6'])-(ev['18']-sh['18']))
    fa={h:sum(int(r['declared']) for r in nz if (r['month'],r['day'])==dt and r['utc']==h) for h in('6','18')};d_fa.append(fa['18']-fa['6'])
   o['dates']=len(dates)
   o['night_minus_day_event_recovery_pts']=round(100*np.mean(d_ev),2);o['p_event']=flip(d_ev)
   o['night_minus_day_net_of_sham_pts']=round(100*np.mean(d_net),2);o['dates_net_positive']=f'{sum(x>0 for x in d_net)}/{len(d_net)}';o['p_net']=flip(d_net)
   o['day_minus_night_noise_declarations_mean']=round(float(np.mean(d_fa)),3);o['p_false_alarm_diff']=flip(d_fa)
   # per event on this set
   o['by_event_net_night_minus_day_pts']={e:round(100*(np.mean([int(r['recovered']) for r in sel if r['source']==e and r['mode']=='event' and r['utc']=='6'])-np.mean([int(r['recovered']) for r in sel if r['source']==e and r['mode']=='sham' and r['utc']=='6'])-np.mean([int(r['recovered']) for r in sel if r['source']==e and r['mode']=='event' and r['utc']=='18'])+np.mean([int(r['recovered']) for r in sel if r['source']==e and r['mode']=='sham' and r['utc']=='18'])),2) for e in sorted({r['source'] for r in sel if r['mode']=='event'})}
   out[key]=o
(Q/'summary.json').write_text(json.dumps(out,indent=1))
for k,o in out.items():print(k,{x:y for x,y in o.items() if not x.startswith('curve')})
k='4-8Hz/heldout/K3';print(out[k]['curve_scale']);[print(x,out[k][x]) for x in out[k] if x.startswith('curve_') and x!='curve_scale']
