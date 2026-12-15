fetch('/academia/contenido.json',{cache:'no-cache'}).then(r=>r.json()).then(raw=>{
const escape=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const data=JSON.parse(JSON.stringify(raw),(k,x)=>typeof x==='string'?escape(x):x)
const p=data.profile
const email=document.querySelector('footer a')
email.textContent=raw.profile.email
email.href='mailto:'+raw.profile.email
const url=l=>/^(https:\/\/|mailto:|#)/.test(l)?l:''
const entries=arr=>arr.map(x=>[x.label,x.title,x.description,url(x.link)])
const groups={research:entries(data.research),teaching:entries(data.teaching),talks:entries(data.talks)}
const titles={research:'Research',teaching:'Teaching & supervision',talks:'Selected talks'}
for(const key of Object.keys(raw).filter(k=>k.startsWith('section:'))){
 const slug=encodeURIComponent(key)
 titles[slug]=escape(key.slice(8))
 groups[slug]=entries(data[key])
 const link=document.createElement('a')
 link.textContent=key.slice(8);link.href='#'+slug
 document.querySelector('nav .cv').before(link)
}
const add=(k,label)=>'<a class="addEntry" href="/academia/editor.html?add='+encodeURIComponent(decodeURIComponent(k))+'" title="Open editor" aria-label="Add '+label+'">+ '+label+'</a>'
const papers=data.publications.map(x=>[x.authors,x.title,x.venue,x.doi,['Journal','Chapter','Proceedings'].indexOf(x.type)])
const news='<section id="news" aria-labelledby="news-title"><h2 id="news-title">News '+add('news','News')+'</h2><ul>'+data.news.map(n=>'<li><time>'+n.date+'</time><span>'+(url(n.link)?'<a href="'+url(n.link)+'">'+n.text+'</a>':n.text)+'</span></li>').join('')+'</ul></section>'
const $=s=>document.querySelector(s),view=$('#view'),profile='<div class="row"><a href="mailto:'+p.email+'">Email</a><a href="https://orcid.org/0000-0002-5274-7443">ORCID</a><a href="https://github.com/ardominguezm">GitHub</a><a href="https://substack.com/@andydominguezm">Substack</a></div>'
function rows(data,cls=''){return '<div class="list '+cls+'">'+data.map(([date,title,desc,link])=>'<article><small>'+date+'</small><div><h3>'+title+'</h3><p>'+desc+'</p>'+(link?'<a href="'+link+'">'+(link.startsWith('mailto')?'Email me':link.startsWith('https://doi.org/')?'Read paper':link.startsWith('https://github.com/')?'Project code':'Learn more')+'</a>':'')+'</div></article>').join('')+'</div>'}
function render(){
let page=location.hash.slice(1)||'home'
document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+page))
if(Object.hasOwn(groups,page)){view.innerHTML='<h1>'+titles[page]+' '+add(page,({research:'Project',teaching:'Course',talks:'Talk'})[page]||'Entry')+(page==='research'?' '+add('publications','Paper'):'')+'</h1>'+rows(groups[page]);return}
if(page==='publications'){
view.innerHTML='<h1>Publications '+add('publications','Paper')+'</h1><div class=row><input type=search aria-label="Search publications" placeholder="Search title, author, year…"><select aria-label="Publication type"><option value="">All publications</option><option value=0>Journal articles</option><option value=1>Springer chapters</option><option value=2>Other proceedings</option></select><span aria-live=polite id=count></span></div><div id=results class=list></div>'
function filter(){let found=papers.filter(p=>p.join(' ').toLowerCase().includes($('input').value.trim().toLowerCase())&&(!$('select').value||p[4]==$('select').value));$('#count').textContent=found.length+' of '+papers.length;$('#results').innerHTML=found.map(([a,t,v,d,k])=>'<article><small>'+['Journal','Chapter','Proceedings'][k]+'</small><div><h3>'+t+'</h3><p>'+a+'<br><i>'+v+'</i></p>'+(d?'<a href="https://doi.org/'+d+'">'+d+'</a>':'')+'</div></article>').join('')||'No matches. Try another term or select all publications.'}
$('input').oninput=$('select').onchange=filter;filter();return}
view.innerHTML='<section class=hero><div><small>Applied mathematics</small><div class=identity><img src="/academia/valencia.png" alt="Andy Domínguez-Monterroza with his Valencia Marathon medal"><h1>Andy<br>Domínguez-<br>Monterroza</h1></div><strong>'+p.role+'</strong><br>'+p.affiliation+'<p>'+p.bio+'</p><p>'+p.personal+'</p>'+profile+'</div><figure><canvas aria-label="Illustrative point cloud sampled from a twisted ring, with edges and triangles at the selected distance"></canvas><figcaption>Vietoris–Rips <input aria-label="Distance threshold" type=range min=2 max=30 value=15><output></output></figcaption></figure></section>'+news+'<div class=head><h2>Selected work '+add('selected','Work')+'</h2><a href="#publications">All publications →</a></div>'+rows(entries(data.selected),'features')
draw()
}
function draw(){
let c=$('canvas'),g=c.getContext('2d'),pts=[],seed=36,r=()=>((seed=seed*16807%2147483647)/2147483647)
c.width=1320;c.height=1000;g.scale(2,2)
for(let i=0;i<360;i++){let a=i*Math.PI/180,b=r()*6.283,R=192+55*Math.cos(b)+8*r(),x=R*Math.cos(a),y=R*Math.sin(a),z=55*Math.sin(b)+57*Math.sin(2*a+.6);pts.push([x,y,z,330+x*.95-y*.31,250+(x*.31+y*.95)*.64+z*.84])}
function paint(){let e=+$('input').value; $('output').textContent='ε = '+(e/100).toFixed(2);g.clearRect(0,0,660,500)
let color='50,76,156',dist=(p,q)=>(p[0]-q[0])**2+(p[1]-q[1])**2+(p[2]-q[2])**2<(e*3.5)**2
g.strokeStyle='rgba('+color+',.32)';g.lineWidth=.9;g.fillStyle='rgba('+color+',.038)'
pts.forEach((p,i)=>{let ns=pts.slice(i+1).filter(q=>dist(p,q));ns.forEach((q,j)=>{g.beginPath();g.moveTo(p[3],p[4]);g.lineTo(q[3],q[4]);g.stroke();for(let k=j+1;k<ns.length;k++){let f=ns[k];if(dist(q,f)){g.beginPath();g.moveTo(p[3],p[4]);g.lineTo(q[3],q[4]);g.lineTo(f[3],f[4]);g.fill()}}})})
pts.forEach((p,i)=>{g.fillStyle=i%13===0?'#6386dd':p[2]>0?'#151e33':'rgb('+color+')';g.beginPath();g.arc(p[3],p[4],i%13===0?4.7:2.9,0,7);g.fill()})}
$('input').oninput=paint;paint()}
function navigate(){
 render()
 if(location.hash==='#news') document.getElementById('news').scrollIntoView()
 else scrollTo(0,0)
}
onhashchange=navigate
navigate()

}).catch(e=>{console.error(e);document.querySelector('#view').textContent='The profile could not load. Please try again or download the CV above.'})