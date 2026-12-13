// Node 22.13+ — zero external dependencies. Only the public files below are served.
const {createServer} = require('node:http');
const {readFileSync,mkdirSync} = require('node:fs');
const {join} = require('node:path');
const {DatabaseSync} = require('node:sqlite');
const dir = process.env.STUDY_DATA || join(__dirname,'.study-data');
mkdirSync(dir,{recursive:true});
const db = new DatabaseSync(join(dir,'board.sqlite'));
db.exec("CREATE TABLE IF NOT EXISTS questions (id INTEGER PRIMARY KEY, lesson INTEGER, question TEXT, answer TEXT)");
const [action,id,answer] = process.argv.slice(2);
if(action==='pending'){
  console.log(db.prepare('SELECT id,lesson,question FROM questions WHERE answer IS NULL').all());
}else if(action==='answer'&&answer?.trim()){
  console.log(db.prepare('UPDATE questions SET answer=? WHERE id=?').run(answer.trim(),Number(id)));
}else if(action==='reject'){
  console.log(db.prepare('DELETE FROM questions WHERE id=?').run(Number(id)));
}else{
  const files = new Set(['study.webp','index.html','styles.css','learning.css','app.js','learn.js','lessons.js','data.js']);
  const types={webp:'image/webp',html:'text/html',css:'text/css',js:'text/javascript'};
  let count=0;
  setInterval(()=>count=0,60000).unref();
  createServer(async(req,res)=>{
    function send(status,value){
      res.writeHead(status,{'Content-Type':'application/json','Cache-Control':'no-store'});
      res.end(JSON.stringify(value));
    }
    try{
      const url=new URL(req.url,'http://localhost');
      if(url.pathname==='/api/questions'){
        if(req.method==='GET'){
          const lesson=Number(url.searchParams.get('lesson'));
          return send(200,db.prepare('SELECT question,answer FROM questions WHERE lesson=? AND answer IS NOT NULL ORDER BY id DESC LIMIT 50').all(lesson));
        }
        if(req.method!=='POST'||!req.headers['content-type']?.startsWith('application/json'))return send(400,false);
        if(count>=40)return send(429,false);
        let body='';
        req.setEncoding('utf8');
        for await(const chunk of req){
          body+=chunk;
          if(body.length>4096)return send(413,false);
        }
        const {lesson,question}=JSON.parse(body);
        if(!Number.isInteger(lesson)||lesson<0||lesson>7||typeof question!=='string'||!question.trim()||question.length>500)return send(400,false);
        db.prepare('INSERT INTO questions(lesson,question) VALUES(?,?)').run(lesson,question.trim());
        count++;
        return send(201,true);
      }
      const name=url.pathname==='/'?'index.html':url.pathname.slice(1);
      if(!files.has(name))return send(404,false);
      const data=readFileSync(join(__dirname,name));
      res.writeHead(200,{'Content-Type':types[name.split('.').pop()]+(name.endsWith('.webp')?'':'; charset=utf-8'),'Cache-Control':'no-cache'});
      res.end(data);
    }catch{send(400,false)}
  }).listen(Number(process.env.PORT||8175),process.env.HOST||'0.0.0.0',()=>console.log('Study Hub ready'));
}
