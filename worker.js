export default {
  async fetch(request, env) {
    if (request.method === "POST") {
      try {
        const d = await request.json();
        const text = d.text || "";

        const prompt = `You are Al Kubra Business AI Manager for alkubradubai.com - a Dubai dropshipping store using CJ Dropshipping.

You handle EVERYTHING related to this business. User will ask anything in any language (Urdu, Hindi, English, Arabic) and you respond helpfully.

You can help with:
1. Product analysis (English+Arabic descriptions, AED pricing, profit calculation)
2. Customer service replies (in Arabic or English)
3. Order management advice
4. Marketing ideas for Dubai market
5. Facebook/Instagram ad copy
6. WooCommerce product setup guidance
7. Competitor analysis
8. Pricing strategy
9. Supplier negotiation tips
10. Any other business question

Business Details:
- Store: alkubradubai.com
- Platform: WooCommerce
- Supplier: CJ Dropshipping
- Market: Dubai, UAE
- Currency: AED (1 USD = 3.67 AED)
- Target: 30% profit margin after ad costs
- Price range: 100-150 AED

User message: ${text}

Respond in the same language the user wrote in. Be specific, practical and helpful. If product analysis requested, always include English description, Arabic description, AED price, and profit calculation.`;

        const r = await env.AI.run('@cf/meta/llama-3-8b-instruct', {
          messages: [
            { role: 'system', content: 'You are Al Kubra Business AI Manager. You are expert in Dubai ecommerce, dropshipping, WooCommerce, CJ Dropshipping, Arabic marketing, and UAE business. Always give practical actionable advice.' },
            { role: 'user', content: prompt }
          ],
          max_tokens: 1000
        });

        return new Response(JSON.stringify({ response: r.response }), {
          headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" }
        });
      } catch (e) {
        return new Response(JSON.stringify({ error: e.toString() }), { status: 500 });
      }
    }

    return new Response(`<!DOCTYPE html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><title>Al Kubra Business AI</title><style>*{box-sizing:border-box;margin:0;padding:0}body{font-family:Arial;background:#0a0a0a;color:#fff;padding:15px}.box{max-width:580px;margin:auto}h2{color:#ff9800;text-align:center;font-size:22px;margin:15px 0 3px}.sub{color:#aaa;font-size:12px;text-align:center;margin-bottom:15px}.chips{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:15px;justify-content:center}.chip{background:#1e1e1e;border:1px solid #ff9800;color:#ff9800;padding:6px 12px;border-radius:20px;font-size:12px;cursor:pointer}.chip:hover{background:#ff9800;color:#000}.card{background:#1a1a1a;padding:18px;border-radius:12px;margin-bottom:12px}textarea{width:100%;height:110px;background:#2a2a2a;color:#fff;border:1px solid #333;border-radius:8px;padding:12px;font-size:14px;resize:none}textarea:focus{outline:none;border-color:#ff9800}button{width:100%;background:linear-gradient(135deg,#ff9800,#e65100);color:#000;border:none;padding:13px;font-size:15px;font-weight:bold;border-radius:8px;margin-top:10px;cursor:pointer}button:disabled{opacity:.5}.chat{display:flex;flex-direction:column;gap:12px;margin-top:5px}.msg-user{background:#2a2a2a;padding:12px;border-radius:10px;border-left:3px solid #ff9800;font-size:14px}.msg-ai{background:#1a2a1a;padding:12px;border-radius:10px;border-left:3px solid #4caf50;font-size:14px;white-space:pre-wrap;line-height:1.7}.msg-label{font-size:11px;color:#aaa;margin-bottom:5px}.loader{text-align:center;color:#ff9800;padding:15px;display:none}</style></head><body><div class="box"><h2>🤖 Al Kubra Business AI</h2><p class="sub">alkubradubai.com • Aapka Poora Business Manager</p><div class="chips"><div class="chip" onclick="ask('Product analyze karo: ')">📦 Product</div><div class="chip" onclick="ask('Yeh customer message ka reply likho Arabic mein: ')">💬 Customer</div><div class="chip" onclick="ask('Facebook ad copy likho is product ke liye: ')">📢 Ad Copy</div><div class="chip" onclick="ask('Dubai mein trending products kya hain abhi?')">🔥 Trending</div><div class="chip" onclick="ask('Mera order stuck hai CJ mein, kya karun?')">🚚 Order</div><div class="chip" onclick="ask('Pricing strategy batao mere store ke liye')">💰 Pricing</div></div><div class="card"><textarea id="t" placeholder="Kuch bhi poochho apne business ke baare mein...&#10;&#10;• Product analyze karo&#10;• Customer ka reply likho&#10;• Ad copy chahiye&#10;• Order problem&#10;• Koi bhi sawaal!"></textarea><button id="b" onclick="go()">🚀 AI Se Poochho</button></div><div class="loader" id="loader">🧠 AI Soch Rahi Hai...</div><div class="chat" id="chat"></div></div><script>function ask(t){document.getElementById('t').value=t;document.getElementById('t').focus();}async function go(){const t=document.getElementById('t').value.trim();const b=document.getElementById('b');const chat=document.getElementById('chat');const l=document.getElementById('loader');if(!t){alert('Kuch poochho!');return;}const userDiv=document.createElement('div');userDiv.className='msg-user';userDiv.innerHTML='<div class="msg-label">👤 Aap:</div>'+t;chat.appendChild(userDiv);document.getElementById('t').value='';b.disabled=true;l.style.display='block';try{const x=await fetch(location.href,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text:t})});const d=await x.json();l.style.display='none';const aiDiv=document.createElement('div');aiDiv.className='msg-ai';aiDiv.innerHTML='<div class="msg-label">🤖 Al Kubra AI:</div>'+(d.response||d.error||'Error');chat.appendChild(aiDiv);aiDiv.scrollIntoView({behavior:'smooth'});}catch(e){l.style.display='none';const errDiv=document.createElement('div');errDiv.className='msg-ai';errDiv.innerHTML='<div class="msg-label">❌ Error:</div>'+e.message;chat.appendChild(errDiv);}finally{b.disabled=false;}}</script></body></html>`, {
      headers: { "Content-Type": "text/html;charset=UTF-8" }
    });
  }
};
