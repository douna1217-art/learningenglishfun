const a=require('acorn'),s=require('fs').readFileSync('games.html','utf8');let n=0;for(const m of s.matchAll(/<script(?![^>]*json)[^>]*>([\s\S]*?)<\/script>/g)){if(!m[1].trim())continue;a.parse(m[1],{ecmaVersion:2017});n++}
const t=s.replace(/data:[^"')]+/g,'');console.log('ES2017 ok',n,'http:',[...new Set((t.match(/(src|href)="https?:[^"]*/g)||[]))],'google',/googleapis|gstatic/.test(t));
