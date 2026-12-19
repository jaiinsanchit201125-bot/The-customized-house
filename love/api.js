/* TCH Love Lab - talks to the Supabase database.
   The key below is the PUBLIC (publishable) key. It is safe to be here:
   the database rules only allow the actions listed in the setup file. */
window.LL = (function(){
  const URL_ = 'https://qetlbxrajrilnvujycgv.supabase.co';
  const KEY = 'sb_publishable_2PeR1pFFIQbazTS_NoDk_A_uPD5DKfs';
  const AB = 'abcdefghjkmnpqrstuvwxyz23456789';
  const rand = n => Array.from(crypto.getRandomValues(new Uint8Array(n)), b => AB[b % 31]).join('');

  async function req(path, opt, token){
    opt = opt || {};
    const h = Object.assign({ apikey: KEY }, opt.headers || {});
    if (token) h.Authorization = 'Bearer ' + token;
    let r;
    try { r = await fetch(URL_ + path, Object.assign({}, opt, { headers: h })); }
    catch (e) { throw new Error("Couldn't reach our server. Check your internet and try again."); }
    if (r.status === 401 && !token && !opt._retry) {
      return req(path, Object.assign({}, opt, { _retry: true, headers: Object.assign({}, opt.headers, { Authorization: 'Bearer ' + KEY }) }));
    }
    const txt = await r.text();
    let data = null; try { data = txt ? JSON.parse(txt) : null; } catch (e) { data = txt; }
    if (!r.ok) {
      const m = data && (data.message || data.msg || data.error_description || data.error);
      const e = new Error(typeof m === 'string' ? m : 'Something went wrong (' + r.status + '). Please try again.');
      e.status = r.status; throw e;
    }
    return data;
  }

  const rpc = (fn, args, token) => req('/rest/v1/rpc/' + fn, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(args || {})
  }, token);

  const TYPES = {
    'audio/webm':['webm','audio/webm'], 'audio/ogg':['ogg','audio/ogg'], 'audio/mpeg':['mp3','audio/mpeg'], 'audio/mp3':['mp3','audio/mpeg'],
    'audio/mp4':['m4a','audio/mp4'], 'audio/x-m4a':['m4a','audio/x-m4a'], 'audio/m4a':['m4a','audio/x-m4a'], 'audio/aac':['aac','audio/aac'],
    'audio/wav':['wav','audio/wav'], 'audio/x-wav':['wav','audio/wav'], 'audio/wave':['wav','audio/wav'],
    'image/jpeg':['jpg','image/jpeg'], 'image/png':['png','image/png'], 'image/webp':['webp','image/webp']
  };
  async function upload(blob){
    const t = TYPES[(blob.type || '').split(';')[0].trim().toLowerCase()];
    if (!t) throw new Error('That file type is not supported. Use an MP3 or M4A audio file, or a JPG/PNG photo.');
    if (blob.size > 5 * 1024 * 1024) throw new Error('Each file must be under 5 MB.');
    const name = 'm/' + rand(24) + '.' + t[0];
    await req('/storage/v1/object/love-media/' + name, {
      method: 'POST', headers: { 'Content-Type': t[1], 'x-upsert': 'false', 'cache-control': '3600' }, body: blob
    });
    return URL_ + '/storage/v1/object/public/love-media/' + name;
  }

  async function shrink(file){
    try {
      const img = await createImageBitmap(file);
      const k = Math.min(1, 1400 / Math.max(img.width, img.height));
      const c = document.createElement('canvas');
      c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      return await new Promise(r => c.toBlob(b => r(b || file), 'image/jpeg', 0.85));
    } catch (e) { return file; }
  }

  /* admin login (email + password from Supabase > Authentication > Users) */
  const auth = {
    async login(email, password){
      return req('/auth/v1/token?grant_type=password', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ email, password }) });
    },
    async refresh(rt){
      return req('/auth/v1/token?grant_type=refresh_token', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ refresh_token: rt }) });
    },
    async logout(token){ try { await req('/auth/v1/logout', { method:'POST' }, token); } catch (e) {} }
  };

  return { URL: URL_, rpc, req, upload, shrink, auth, rand };
})();
