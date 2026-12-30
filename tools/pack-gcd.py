"""Pack factual GCD metadata exported from gcdata.org (CC BY-SA 4.0).
Input: json arrays of [issue_id,series_id,series_name,series_year_began,
issue_number_raw,publication_date,on_sale_date,(variant_of_issue_id)].
Output: static series index and period shards. No comic images/pages are included.
"""
import argparse, collections, json, re
from pathlib import Path
parser=argparse.ArgumentParser()
parser.add_argument('files',nargs='+',type=Path)
parser.add_argument('--out',type=Path,default=Path('hq-data'))
parser.add_argument('--snapshot',default='2026-12-15')
args=parser.parse_args()
def integer(s,default=0):
    try:return int(s)
    except (ValueError,TypeError):return default
def clean(s):
    return str(s or '').strip()
def date(s):
    n=integer(s)
    return n if n>=19000000 else 0
def write(path,obj):
    path.write_text(json.dumps(obj,ensure_ascii=False,separators=(',',':')),encoding='utf-8')
args.out.mkdir(parents=True,exist_ok=True)
data={}
future=0
for f in args.files:
    for row in json.loads(f.read_text()):
        if len(row)<7:raise ValueError(f'Invalid row {row}')
        id,sid,name,beg,num,pub,sale=row[:7]
        id,sid,beg=integer(id),integer(sid),integer(beg)
        if id<=0 or sid<=0 or not clean(name):raise ValueError(f'Invalid identifier {row}')
        pub,sale=date(pub),date(sale)
        if len(row)>7 and integer(row[7])!=0:continue
        if pub>=20270000 or sale>=20270000:future+=1;continue
        data[id]=[id,sid,clean(name),beg if beg>1900 else 0,clean(num),pub,sale]
series={}
shards=collections.defaultdict(list)
for id,sid,name,beg,num,pub,sale in data.values():
    # Cover date is the primary publication order, not story date. On sale date is retained separately.
    yr=(pub or sale)//10000
    bucket=str(yr) if 1939<=yr<=2026 else 'unknown'
    shards[bucket].append([id,sid,num,pub,sale])
    if sid not in series:series[sid]=[sid,name,beg,0,set(),9999,0]
    s=series[sid];s[3]+=1;s[4].add(bucket)
    if yr:s[5]=min(s[5],yr);s[6]=max(s[6],yr)
for s in series.values():
    s[4]=sorted(s[4],key=lambda x:9999 if x=='unknown' else int(x))
    if s[5]==9999:s[5]=0
# bundle a decade, index has year list; each decade is smaller than 1 MiB
parts=collections.defaultdict(dict)
years={}
for bucket,rows in sorted(shards.items(),key=lambda p:9999 if p[0]=='unknown' else int(p[0])):
    rows.sort(key=lambda x:(x[3] or x[4] or 99999999,x[4] or 99999999,x[1],x[0]))
    part='unknown' if bucket=='unknown' else str(int(bucket)//10*10)
    parts[part][bucket]=rows
    years[bucket]={'file':part+'.json','count':len(rows)}
for part,obj in parts.items():write(args.out/(part+'.json'),obj)
write(args.out/'index.json',{'snapshot':args.snapshot,'count':len(data),'seriesCount':len(series),'futureExcluded':future,'years':years,'series':sorted(series.values(),key=lambda s:(s[1].casefold(),s[2],s[0]))})
print('Issues',len(data),'series',len(series),'future excluded',future,'undated',len(shards['unknown']))
