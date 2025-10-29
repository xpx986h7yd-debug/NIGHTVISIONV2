import React, { useState } from 'react';

export default function NightVisionB2B() {
  const gallery = [
    '/assets/nightvision/nightvision_machine1.png',
    '/assets/nightvision/nightvision_machine2.png',
    '/assets/nightvision/nightvision_machine3.png',
  ];

  const FORM_ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT || '';

  return (
    <div className=\"w-full min-h-screen bg-black text-white font-[Cinzel] uppercase tracking-wide\">
      <style>{\`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@700&display=swap');
        /* Pulsation globale synchronisée */
        @keyframes haloPulse { 0%,100%{ box-shadow:0 0 12px 4px rgba(204,16,16,.4),0 0 40px 10px rgba(204,16,16,.3);} 50%{ box-shadow:0 0 25px 10px rgba(204,16,16,.85),0 0 70px 24px rgba(204,16,16,.6);} }
        @keyframes textGlow { 0%,100%{ text-shadow:0 0 10px rgba(204,16,16,.4),0 0 30px rgba(204,16,16,.2);} 50%{ text-shadow:0 0 20px rgba(204,16,16,.95),0 0 40px rgba(204,16,16,.7);} }
        .halo-sync{ animation: haloPulse 4s ease-in-out infinite; transition: all .3s ease; }
        .halo-sync:hover{ box-shadow:0 0 40px 15px rgba(255,40,40,.9),0 0 90px 30px rgba(204,16,16,.8); transform:scale(1.05); }
        .title-halo{ animation: textGlow 4s ease-in-out infinite; }
        /* Header blur/gloss */
        .nv-header{ backdrop-filter: blur(6px); background: rgba(0,0,0,.75); border-bottom: 1px solid rgba(38,38,38,.9); }
        .nv-footer{ border-top:1px solid rgba(38,38,38,.9); }
      \`}</style>

      {/* HEADER FIXE */}
      <header className=\"nv-header fixed inset-x-0 top-0 z-50\">
        <div className=\"mx-auto flex max-w-7xl items-center justify-between px-6 py-4\">
          <div className=\"flex items-center gap-3\">
            <img src=\"/assets/nightvision/nightvision_logo_red_dark.png\" alt=\"Night Vision\" className=\"h-7 w-7 rounded halo-sync\" />
            <span className=\"tracking-widest\">NIGHT VISION</span>
          </div>
          <nav className=\"hidden items-center gap-8 md:flex text-sm text-neutral-300\">
            <a href=\"#solutions\" className=\"hover:text-white\">SOLUTIONS</a>
            <a href=\"#avantages\" className=\"hover:text-white\">AVANTAGES</a>
            <a href=\"#galerie\" className=\"hover:text-white\">GALERIE</a>
            <a href=\"#contact\" className=\"hover:text-white\">CONTACT</a>
          </nav>
          <a href=\"#contact\" className=\"halo-sync rounded-xl bg-[#CC1010] px-4 py-2 text-sm text-white\">DEMANDER UNE INSTALLATION</a>
        </div>
      </header>

      {/* OFFSET POUR LE HEADER FIXE */}
      <div className=\"pt-20\" />

      {/* BANDEAU ARTISTIQUE AVEC HALO (réduit de 25%) */}
      <div className=\"relative w-full h-[285px] overflow-hidden\">
        <img src=\"/assets/nightvision/ebeeaa61216e13f9916808c51a016f47-2.jpg\" alt=\"Bandeau Night Vision\" className=\"h-full w-full object-cover opacity-90\" />
        <div className=\"absolute inset-0 bg-gradient-to-b from-[#CC1010]/40 via-transparent to-black/90\" />
        <div className=\"absolute bottom-0 left-0 right-0 h-[135px] bg-[radial-gradient(circle_at_center,rgba(204,16,16,0.9)_0%,rgba(204,16,16,0.6)_30%,transparent_80%)] blur-3xl\" />
        <div className=\"absolute bottom-[-30px] left-0 right-0 h-[105px] bg-[radial-gradient(circle_at_center,rgba(204,16,16,0.55)_0%,rgba(204,16,16,0.25)_40%,transparent_90%)] blur-[80px] opacity-90\" />
      </div>

      {/* HERO */}
      <section className=\"relative z-10 py-24 text-center\">
        <h1 className=\"title-halo bg-gradient-to-r from-[#CC1010] to-[#ff3b3b] bg-clip-text text-6xl font-bold text-transparent\">DISTRIBUTEURS AUTOMATIQUES DE LUNETTES</h1>
        <p className=\"mt-6 text-2xl text-neutral-300\">POUR CLUBS, BARS ET FESTIVALS</p>
      </section>

      {/* SOLUTIONS */}
      <section id=\"solutions\" className=\"mx-auto grid max-w-7xl grid-cols-1 gap-10 px-10 pb-32 md:grid-cols-3\">
        {[
          {img:'/assets/nightvision/distributeur_grand.png', title:'CLUBS', desc:'IMPACT VISUEL FORT · GRANDE CAPACITÉ'},
          {img:'/assets/nightvision/distributeur_mini.png', title:'PETITS CLUBS / BARS', desc:'FORMAT COMPACT · FAIBLE ENCOMBREMENT'},
          {img:'/assets/nightvision/distributeur_festival.png', title:'FESTIVALS', desc:'MOBILE ET ROBUSTE · GRANDE AFFLUENCE'},
        ].map(({img,title,desc}) => (
          <div key={title} className=\"flex flex-col overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-950 transition-all hover:shadow-[0_0_45px_rgba(204,16,16,0.4)]\">
            <img src={img} alt={title} className=\"h-60 w-full object-cover\" />
            <div className=\"flex flex-grow flex-col justify-between p-6 text-center\">
              <div>
                <h3 className=\"mb-2 text-2xl text-[#CC1010]\">{title}</h3>
                <p className=\"mb-6 text-sm text-neutral-300\">{desc}</p>
              </div>
              <button className=\"halo-sync mt-auto rounded-lg bg-[#CC1010] px-6 py-2 text-white\">{title==='FESTIVALS'?'ÉQUIPER SON FESTIVAL':'ÉQUIPER SON CLUB'}</button>
            </div>
          </div>
        ))}
      </section>

      {/* AVANTAGES */}
      <section id=\"avantages\" className=\"mx-auto grid max-w-7xl grid-cols-1 gap-10 px-10 py-24 text-center md:grid-cols-4\">
        {[
          {title:'INSTALLATION CLÉ EN MAIN', desc:'AUCUNE GESTION — NOUS NOUS OCCUPONS DE TOUT.'},
          {title:'REVENU SUPPLÉMENTAIRE', desc:'UN FLUX COMPLÉMENTAIRE ET RÉGULIER.'},
          {title:'MEILLEURE EXPÉRIENCE CLIENT', desc:'SERVICE PRATIQUE ET STYLÉ, SANS INTERRUPTION.'},
          {title:'IMAGE FORTE', desc:'PRÉSENCE VISUELLE INNOVANTE ET DISTINCTIVE.'},
        ].map(({title,desc}) => (
          <div key={title} className=\"rounded-2xl border border-neutral-800 bg-neutral-950 p-8 transition-all hover:shadow-[0_0_45px_rgba(204,16,16,0.4)]\">
            <h3 className=\"halo-sync mb-3 text-xl text-[#CC1010]\">{title}</h3>
            <p className=\"text-sm text-neutral-300\">{desc}</p>
          </div>
        ))}
      </section>

      {/* GALERIE */}
      <section id=\"galerie\" className=\"border-y border-neutral-900 bg-neutral-950 py-24\">
        <div className=\"mx-auto max-w-7xl px-10\">
          <h2 className=\"title-halo mb-10 text-center text-3xl\">GALERIE</h2>
          <div className=\"grid gap-10 md:grid-cols-2\">
            <div className=\"grid grid-cols-3 gap-3\">
              {gallery.map((src,i) => (
                <div key={i} className=\"aspect-[4/5] rounded-xl border border-neutral-800 bg-cover bg-center\" style={{backgroundImage:\`url(\${src})\`}} />
              ))}
            </div>
            <div className=\"text-center\">
              <h3 className=\"halo-sync mb-4 text-2xl text-[#CC1010]\">CLIP 8S</h3>
              <video autoPlay muted loop playsInline className=\"aspect-video w-full rounded-2xl border border-neutral-800 object-cover\">
                <source src=\"/assets/nightvision/nightvision_clip8s.mp4\" type=\"video/mp4\" />
              </video>
              <p className=\"mt-3 text-sm text-neutral-400\">VIDÉO EN BOUCLE (8S) POUR SITE, EMAIL & SMS.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id=\"contact\" className=\"mx-auto max-w-3xl px-10 py-24 text-center\">
        <h2 className=\"title-halo mb-6 text-3xl\">DEMANDE D’INSTALLATION</h2>
        <p className=\"mb-10 text-neutral-300\">REJOIGNEZ LES LIEUX ÉQUIPÉS NIGHT VISION ET OFFREZ À VOS CLIENTS UNE EXPÉRIENCE UNIQUE.</p>
        <Form />
      </section>

      {/* FOOTER */}
      <footer className=\"nv-footer border-neutral-900 bg-black py-10\">
        <div className=\"mx-auto flex max-w-7xl flex-col items-start justify-between gap-3 px-6 md:flex-row md:items-center\">
          <div className=\"flex items-center gap-3\">
            <img src=\"/assets/nightvision/nightvision_logo_red_dark.png\" alt=\"Night Vision\" className=\"h-6 w-6 rounded halo-sync\" />
            <span className=\"tracking-widest\">NIGHT VISION</span>
          </div>
          <div className=\"text-xs text-neutral-400\">CONTACT@NIGHTVISION.FR · MENTIONS LÉGALES · © NIGHT VISION</div>
        </div>
      </footer>
    </div>
  );
}

function Form(){
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');
  async function handleSubmit(e){
    e.preventDefault();
    setStatus('loading');
    setError('');
    const formEl = e.currentTarget;
    const data = new FormData(formEl);
    try{
      if (FORM_ENDPOINT){
        const res = await fetch(FORM_ENDPOINT, { method:'POST', body: data });
        if(!res.ok) throw new Error('Échec de l’envoi');
      }
      setStatus('success');
      formEl.reset();
    }catch(err){
      setStatus('error');
      setError('Impossible d’envoyer le formulaire pour le moment.');
    }
  }
  if(status==='success'){
    return (<div className=\"rounded-2xl border border-neutral-800 bg-neutral-950 p-8\">
      <p className=\"text-[#CC1010]\">✔ DEMANDE ENVOYÉE</p>
      <p className=\"mt-2 text-neutral-300\">Merci ! Nous vous recontactons rapidement.</p>
    </div>);
  }
  return (<form name=\"installation\" method=\"POST\" data-netlify=\"true\" netlify-honeypot=\"_gotcha\" onSubmit={handleSubmit} className=\"grid grid-cols-1 gap-4 text-left md:grid-cols-2\">
    <input type=\"hidden\" name=\"form-name\" value=\"installation\" />
    <input type=\"hidden\" name=\"_subject\" value=\"Nouvelle demande d’installation — Night Vision\" />
    <p className=\"hidden\"><label>Ne pas remplir: <input name=\"_gotcha\" /></label></p>
    <input name=\"etablissement\" placeholder=\"NOM DE L’ÉTABLISSEMENT\" className=\"col-span-2 rounded-xl border border-neutral-800 bg-neutral-950 px-4 py-3 focus:border-[#CC1010]\" required />
    <select name=\"type\" className=\"rounded-xl border border-neutral-800 bg-neutral-950 px-4 py-3 focus:border-[#CC1010]\">
      <option>CLUB</option><option>BAR / PETIT CLUB</option><option>FESTIVAL</option>
    </select>
    <input name=\"ville\" placeholder=\"VILLE\" className=\"rounded-xl border border-neutral-800 bg-neutral-950 px-4 py-3 focus:border-[#CC1010]\" required />
    <input name=\"email\" type=\"email\" placeholder=\"EMAIL\" className=\"rounded-xl border border-neutral-800 bg-neutral-950 px-4 py-3 focus:border-[#CC1010]\" required />
    <input name=\"telephone\" placeholder=\"TÉLÉPHONE\" className=\"rounded-xl border border-neutral-800 bg-neutral-950 px-4 py-3 focus:border-[#CC1010]\" />
    <textarea name=\"message\" placeholder=\"MESSAGE\" rows={{4}} className=\"col-span-2 rounded-xl border border-neutral-800 bg-neutral-950 px-4 py-3 focus:border-[#CC1010]\" />
    <div className=\"col-span-2 mt-4 text-center\">
      <button disabled={{status==='loading'}} type=\"submit\" className=\"halo-sync rounded-xl bg-[#CC1010] px-6 py-3 text-white\">{{status==='loading' ? 'ENVOI…' : 'DEMANDER UNE INSTALLATION'}}</button>
      {{status==='error' && <p className=\"mt-3 text-sm text-red-400\">{error}</p>}}
    </div>
  </form>);
}
