export default async function handler(req,res){
res.setHeader('Cache-Control','no-store');
if(req.method!=='POST')return res.status(405).json({error:'Method not allowed'});
try{const body=typeof req.body==='string'?JSON.parse(req.body):req.body;const u=new URL(body.url);if(u.origin!=='https://bhim.onelink.me'||u.username||u.password||u.search||u.hash||!/^\/[A-Za-z0-9]+\/[A-Za-z0-9_-]+$/.test(u.pathname))return res.status(400).json({error:'Automatic resolution supports BHIM short links only'});
const r=await fetch(u,{redirect:'manual',headers:{'User-Agent':'Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36'},signal:AbortSignal.timeout(8000)});const location=r.headers.get('location');await r.body?.cancel();return location?res.status(200).json({location}):res.status(422).json({error:'No redirect returned'});
}catch{return res.status(502).json({error:'Could not resolve link'});}}