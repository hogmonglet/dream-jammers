
import subprocess,json,sys,collections,statistics as st
from concurrent.futures import ThreadPoolExecutor
f,tag=sys.argv[1:3];jobs=json.loads(sys.argv[3])
def run(j):
    o=subprocess.run(['node','/home/claude/branch/sim.cjs',f,'/home/claude/branch/bot6.js',json.dumps(j)],capture_output=True,text=True)
    try:
        L=o.stdout.strip().split('\n');d=json.loads(L[0]);d['err']=L[1].split('errors')[1].strip();d['at']=j.get('at','full');return d
    except Exception: return {'skill':j['skill'],'fail':(o.stdout+o.stderr)[-400:],'at':j.get('at')}
with ThreadPoolExecutor(2) as ex:R=list(ex.map(run,jobs))
json.dump(R,open(f'/tmp/bot_{tag}.json','w'))
for d in R:
    if 'fail' in d:print(d);continue
    a=max(1,d.get('act',1));print(d['at'],d['skill'],d['seed'],'R',d['round'],'min',d['t'],d['fin'],'g4',d.get('gate4'),'ink',d['stn'],d.get('ink1'),d.get('ink5'),'boss',round(d.get('ft',0)),'s eyes',d.get('eyes'),'mouth',d.get('mouth'),'casts/hits',d.get('psy'),'drops',d.get('drop'),'chunks',d.get('chk'),'deaths',d.get('bd'),'win',d['win'],'last',d.get('last') if d['dead'] else '-','lost',d.get('lost'),'below',d.get('below'),'raids',d['raids'],'dry%',round(100*d.get('dry',0)/a),'full%',round(100*d.get('full',0)/a),'sg',d.get('sg'),'stuckP',len(d['stuckP']),'err',d['err'])
