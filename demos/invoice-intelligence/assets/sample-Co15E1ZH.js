var e=e=>Uint8Array.from(e,e=>e.charCodeAt(0)&255),t=e=>`(${e.replace(/[\\()]/g,e=>`\\${e}`)})`;function n(n){let r=[],i=(...t)=>(r.push(t.map(t=>typeof t==`string`?e(t):t)),r.length),a=(e,t)=>i(`<< ${e} /Length ${t.length} >>
stream
`,t,`
endstream`),o=n.pages.length,s=n.attachments??[],c=4+o*2,l=s.map((e,n)=>`${t(e.name)} ${c+n*2} 0 R`).join(` `);i(`<< /Type /Catalog /Pages 2 0 R${s.length>0?` /Names << /EmbeddedFiles << /Names [${l}] >> >>`:``}${n.catalog?` ${n.catalog}`:``} >>`),i(`<< /Type /Pages /Count ${o} /Kids [${n.pages.map((e,t)=>`${4+t*2} 0 R`).join(` `)}] >>`),i(`<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>`),n.pages.forEach((n,r)=>{if(i(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R >> >> /Contents ${4+r*2+1} 0 R >>`),typeof n==`object`&&!Array.isArray(n)){a(`/Filter ${n.filter}`,n.packed);return}let o=n===`drawing`?`0.85 g
60 120 475 620 re
f
`:`BT
/F1 11 Tf
56 780 Td
15 TL
${n.map(e=>`${t(e)} Tj
T*
`).join(``)}ET
`;a(``,e(o))}),s.forEach((e,n)=>{i(`<< /Type /Filespec /F ${t(e.name)} /UF ${t(e.name)} /AFRelationship /Alternative /EF << /F ${c+n*2+1} 0 R >> >>`),e.deflated?a(`/Type /EmbeddedFile /Subtype /text#2Fxml /Filter ${e.filter??`/FlateDecode`}`,e.deflated):a(`/Type /EmbeddedFile /Subtype /text#2Fxml`,new TextEncoder().encode(e.text))});let u=``;if(n.protect){let e=e=>Array.from({length:32},(t,n)=>(e+n*37&255).toString(16).padStart(2,`0`)).join(``);u=` /Encrypt ${i(`<< /Filter /Standard /V 1 /R 2 /Length 40 /P -44 /O <${e(17)}> /U <${e(91)}> >>`)} 0 R /ID [<00112233445566778899aabbccddeeff> <00112233445566778899aabbccddeeff>]`}let d=[e(`%PDF-1.7
%âãÏÓ
`)],f=d[0]?.length??0,p=[],m=e=>{d.push(e),f+=e.length};r.forEach((t,n)=>{p.push(f),m(e(`${n+1} 0 obj
`)),t.forEach(m),m(e(`
endobj
`))});let h=f;m(e(`xref
0 ${r.length+1}
0000000000 65535 f 
${p.map(e=>`${String(e).padStart(10,`0`)} 00000 n 
`).join(``)}`)),m(e(`trailer
<< /Size ${r.length+1} /Root 1 0 R${u} >>
startxref
${h}
%%EOF
`));let g=new Uint8Array(f),_=0;for(let e of d)g.set(e,_),_+=e.length;return g}export{n as buildPdf};