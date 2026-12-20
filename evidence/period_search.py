import numpy as np
from astropy.timeseries import BoxLeastSquares
for name in ['w1','w2']:
 t,m,s,p=np.loadtxt(name+'.csv',delimiter=',').T
 for cut in ['all','early','late']:
  x={'all':s>=0,'early':s<10,'late':s>=10}[cut]
  b=BoxLeastSquares(t[x],-m[x])
  freq=np.linspace(.2,2.5,460001)
  v=b.power(1/freq[::-1],.09493,oversample=12)
  ids=[]
  for j in np.argsort(-v.power):
   if all(abs(1/v.period[j]-1/v.period[k])>1/(np.ptp(t[x])) for k in ids):ids.append(j)
   if len(ids)==6:break
  print(name,cut,[(float(round(v.period[z],7)),float(round(v.power[z],6)),float(round(v.depth[z],4))) for z in ids],flush=True)
  if cut=='all':
   print('depth in TESS window',np.median(m[abs(p)<.035])-np.median(m[abs(p)>=.035]))
   for u in [1.357840633,1.35615724,1.354478015,2*1.35615724]:
    r=b.power([u],.09493,oversample=12)
    print(u,r.power[0],r.depth[0],((r.transit_time[0]-1853.584891)/u+.5)%1-.5,flush=True)
