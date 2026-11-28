(() => {
  const planning = document.getElementById('planning');
  if (!planning || planning.querySelector('.priority-2027')) return;

  const section = document.createElement('section');
  section.className = 'panel priority-2027';
  section.innerHTML = `
    <div class="eyebrow">Priorização de iniciativas · impacto × custo</div>
    <h2>Onde colocar energia em 2027 — e o que não deve virar prioridade.</h2>
    <p class="intro">A matriz orienta a sequência de execução. Impacto considera potencial de mudança clínica, adoção, experiência e resultado de conta; custo combina investimento, esforço de implantação e dependências. É uma direção de trabalho para validar em workshop, não um orçamento aprovado.</p>
    <div class="matrix-caption"><span>↑ IMPACTO ESPERADO</span><strong>BAIXO CUSTO <span aria-hidden="true">━━━→</span> ALTO CUSTO</strong></div>
    <div class="priority-matrix" aria-label="Matriz de impacto por custo">
      <article class="quadrant first"><span class="quadrant-tag">Alto impacto · menor custo</span><h3>Faça primeiro</h3><ul><li>Planos de conta por barreira dominante e decisor.</li><li>Educação para ginecologistas sobre preservação e encaminhamento precoce.</li><li>Ritual pós-ação 30/60/90 dias para ativar equipe e prescritor.</li></ul></article>
      <article class="quadrant phase"><span class="quadrant-tag">Alto impacto · maior custo</span><h3>Crie fases no roadmap</h3><ul><li>Programa de experiência da paciente com clínicas prioritárias.</li><li>Awareness não promocional sobre fertilidade e preservação.</li><li>Governança de previsão, estoque e reposição por conta.</li></ul></article>
      <article class="quadrant fit"><span class="quadrant-tag">Menor impacto · menor custo</span><h3>Encaixes táticos</h3><ul><li>Kit de próxima ação após evento, visita ou discussão de caso.</li><li>Materiais por marca, papel e estágio da decisão clínica.</li><li>Painel mensal de sinais: mix, ruptura, preço e próxima ação.</li></ul></article>
      <article class="quadrant stop"><span class="quadrant-tag">Menor impacto · maior custo</span><h3>Elimine ou redesenhe</h3><ul><li>Eventos sem público, hipótese, dono e follow-up.</li><li>Desconto sem contrapartida de mix, uso, recompra ou acesso.</li><li>Treinamento isolado, sem implantação e indicador de mudança.</li></ul></article>
    </div>
    <div class="roadmap-2027"><div class="roadmap-title"><span>Sequência recomendada</span><h3>O que executar ao longo de 2027.</h3></div><div class="roadmap-cards"><article><b>Q1 · Fundar</b><p>Segmentar contas e decisores; definir baseline de mix, preço e abastecimento; fechar playbooks por produto e barreira.</p></article><article><b>Q2 · Ativar</b><p>Escalar educação científica, microencontros e casos; operar planos de conta com próxima ação e acompanhamento 30/60/90.</p></article><article><b>Q3 · Integrar</b><p>Pilotar experiência da paciente e preservação da fertilidade em redes prioritárias; conectar demanda, atendimento e estoque.</p></article><article><b>Q4 · Escalar</b><p>Medir ganhos e lacunas; ampliar o que converteu, corrigir execução local e preparar a contratualização do ciclo seguinte.</p></article></div></div>
    <div class="success-risk-grid"><article class="success-card"><div class="card-kicker">Fatores-chave de sucesso</div><h3>O que precisa funcionar junto.</h3><ol><li>Conteúdo, limites e canais validados por Médica e Compliance antes da ativação.</li><li>Uma conta, um plano, um dono e uma próxima ação com prazo.</li><li>Segmentação por protocolo, barreira e papel decisor — não apenas por contrato ou potencial.</li><li>Abastecimento, previsão e reposição acompanhando a geração de demanda.</li><li>Ritual mensal de dados e decisão: uso, mix, preço, ruptura e conversão.</li></ol></article><article class="risk-card"><div class="card-kicker">Fatores de risco</div><h3>O que pode reduzir o retorno.</h3><ol><li>Awareness amplo ou promocional demais, sem aprovação e objetivo educacional claro.</li><li>Volume sustentado por erosão de preço, em vez de adoção e recorrência.</li><li>Educação sem conexão com uma conta, um caso ou uma mudança de prática.</li><li>Clínica sem adesão operacional local para transformar a recomendação em rotina.</li><li>Mudanças de protocolo, pressão competitiva ou fragmentação de acesso sem resposta por produto.</li></ol></article></div>`;

  const matrix = section.querySelector('.priority-matrix');
  matrix.insertAdjacentHTML('afterend', `
    <section class="kpi-kor-2027" aria-label="KPIs e KORs recomendados">
      <div class="kpi-header"><div><span class="card-kicker">Direcionadores de meta 2027</span><h3>KPIs medem execução. KORs mostram se a estratégia mudou o resultado.</h3></div><p>Metas numéricas devem ser fechadas após o baseline do Q1. A sugestão abaixo deixa claro o que acompanhar, quem usa o dado e qual resultado a Organon precisa buscar.</p></div>
      <div class="metric-columns">
        <article class="metric-column kpi-column"><div class="metric-title"><span>KPIs</span><b>Indicadores de execução e adoção</b></div><div class="metric-row"><strong>Ativação de contas</strong><small>% de contas prioritárias com plano, dono e próxima ação registrada.</small></div><div class="metric-row"><strong>Conversão pós-ação</strong><small>% de eventos, visitas e treinamentos que geram ação 30/60/90.</small></div><div class="metric-row"><strong>Cobertura qualificada</strong><small>Decisores e influenciadores alcançados por segmento clínico.</small></div><div class="metric-row"><strong>Disponibilidade</strong><small>Taxa de ruptura, tempo de reposição e previsão por conta.</small></div><div class="metric-row"><strong>Qualidade de conteúdo</strong><small>Uso, avaliação e avanço de conhecimento em jornadas educacionais.</small></div></article>
        <article class="metric-column kor-column"><div class="metric-title"><span>KORs</span><b>Resultados-chave que justificam o plano</b></div><div class="metric-row"><strong>Adoção e recorrência</strong><small>Crescimento de uso recorrente nas contas prioritárias, por marca e protocolo.</small></div><div class="metric-row"><strong>Mix estratégico</strong><small>Evolução do portfólio coordenado no momento clínico adequado.</small></div><div class="metric-row"><strong>Valor sustentável</strong><small>Resultado por conta com menor dependência de concessão comercial.</small></div><div class="metric-row"><strong>Experiência da clínica</strong><small>Maior previsibilidade para equipe, paciente e acesso ao tratamento.</small></div><div class="metric-row"><strong>Expansão de jornada</strong><small>Mais encaminhamento precoce, preservação e continuidade após o ciclo inicial.</small></div></article>
      </div>
      <div class="metric-footer"><strong>Ritual sugerido:</strong> painel mensal por marca e conta; revisão trimestral de prioridades; decisão explícita de escalar, corrigir ou interromper cada iniciativa.</div>
    </section>`);

  const anchor = planning.querySelector('.insight-opportunities');
  if (anchor) anchor.insertAdjacentElement('afterend', section); else planning.appendChild(section);
  const css = document.createElement('style');
  css.textContent = `#planning .planning-hero{background:linear-gradient(135deg,#062b41 0%,#0b5364 55%,#087d75 100%)!important;color:#fff!important;border-color:#0b5962!important}#planning .planning-hero h2{color:#fff!important;text-shadow:none!important}#planning .planning-hero .eyebrow{color:#b9f0e8!important}#planning .planning-hero .intro{color:#e4f5f2!important}#planning .planning-hero .strategy-grid article{background:rgba(255,255,255,.12)!important;border-color:rgba(184,240,232,.58)!important}#planning .planning-hero .strategy-grid b{color:#fff!important}#planning .planning-hero .strategy-grid p{color:#e2f6f2!important}.priority-2027{margin-top:28px;background:linear-gradient(145deg,#fff 0%,#f2fbfa 100%);border:1px solid #cce3df!important}.priority-2027 h2{max-width:830px;margin-bottom:8px}.priority-2027>.intro{max-width:990px;color:#46636a;line-height:1.55}.matrix-caption{margin:24px 0 9px;display:flex;justify-content:space-between;gap:16px;color:#527079;font-size:12px;font-weight:800;letter-spacing:.02em}.matrix-caption span{color:#00877e}.priority-matrix{display:grid;grid-template-columns:1fr 1fr;gap:10px;border-left:4px solid #0c8b82;border-bottom:4px solid #0c8b82;padding:0 0 9px 9px}.quadrant{min-height:188px;border-radius:12px;padding:17px 18px;border:1px solid #d9e7e4}.quadrant h3{margin:7px 0 10px;color:#173d49;font-size:21px}.quadrant ul{margin:0;padding-left:18px;color:#3f5e66;font-size:13px;line-height:1.47}.quadrant li+li{margin-top:6px}.quadrant-tag{font-size:10px;text-transform:uppercase;letter-spacing:.08em;font-weight:900}.first{background:#e2f4ee;border-color:#8ccfc4}.first .quadrant-tag{color:#008579}.phase{background:#eaf2f9;border-color:#9fc9e1}.phase .quadrant-tag{color:#31769b}.fit{background:#fff5dc;border-color:#e7cd85}.fit .quadrant-tag{color:#947019}.stop{background:#fff0eb;border-color:#f0aa9d}.stop .quadrant-tag{color:#b15445}.roadmap-2027{margin-top:25px;padding-top:21px;border-top:1px solid #d7e8e5}.roadmap-title span,.card-kicker{display:block;color:#00877e;text-transform:uppercase;letter-spacing:.1em;font-size:11px;font-weight:900}.roadmap-title h3{margin:5px 0 13px;color:#183e4a;font-size:23px}.roadmap-cards{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}.roadmap-cards article{border-radius:11px;padding:14px;background:#fff;border:1px solid #d9e7e4;border-top:4px solid #0b8d83}.roadmap-cards b{display:block;color:#007d76;font-size:14px}.roadmap-cards p{color:#526d74;font-size:12px;line-height:1.45;margin:7px 0 0}.success-risk-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:26px}.success-risk-grid article{border-radius:12px;padding:20px}.success-card{background:#073a4b;color:#fff}.risk-card{background:#fff7f2;border:1px solid #f0c1ae}.success-risk-grid h3{font-size:21px;margin:7px 0 12px}.success-card h3{color:#fff}.risk-card h3{color:#7b3f32}.success-risk-grid ol{padding-left:20px;margin:0;font-size:13px;line-height:1.48}.success-risk-grid li+li{margin-top:7px}.success-card li{color:#d9efed}.success-card .card-kicker{color:#9fe3d8}.risk-card .card-kicker{color:#c05b49}.risk-card li{color:#684b43}@media(max-width:780px){.matrix-caption{display:block}.matrix-caption strong{display:block;margin-top:4px}.priority-matrix,.success-risk-grid,.roadmap-cards{grid-template-columns:1fr}.quadrant{min-height:0}.roadmap-cards article{min-height:0}}`;
  document.head.appendChild(css);
  const polish = document.createElement('style');
  polish.textContent = `.priority-matrix{position:relative;gap:14px;padding:12px 12px 18px 18px;border:0;background:linear-gradient(90deg,#087d75 0 3px,transparent 3px),linear-gradient(0deg,#087d75 0 3px,transparent 3px);background-repeat:no-repeat;background-size:100% 100%;border-radius:0 0 0 16px}.quadrant{min-height:202px;box-shadow:0 8px 20px rgba(15,62,66,.06);transition:transform .2s ease,box-shadow .2s ease}.quadrant:hover{transform:translateY(-3px);box-shadow:0 14px 28px rgba(15,62,66,.12)}.quadrant h3{font-size:23px;letter-spacing:-.02em}.quadrant-tag{display:inline-flex;padding:5px 8px;border-radius:999px;background:rgba(255,255,255,.68)}.kpi-kor-2027{margin-top:24px;padding:22px;border:1px solid #cfe5e1;border-radius:16px;background:radial-gradient(circle at 100% 0,#e0f5f0 0,transparent 37%),#fff}.kpi-header{display:flex;justify-content:space-between;align-items:end;gap:28px;margin-bottom:18px}.kpi-header h3{margin:6px 0 0;color:#173d49;font-size:24px;max-width:680px}.kpi-header p{margin:0;max-width:390px;color:#587078;font-size:12px;line-height:1.48}.metric-columns{display:grid;grid-template-columns:1fr 1fr;gap:14px}.metric-column{overflow:hidden;border-radius:13px;border:1px solid #d8e8e5;background:#fff}.metric-title{padding:14px 16px;background:#eef9f7;border-bottom:1px solid #d8e8e5}.metric-title span{display:block;font-size:10px;font-weight:900;letter-spacing:.13em;color:#00877e}.metric-title b{display:block;color:#173d49;font-size:15px;margin-top:3px}.kor-column .metric-title{background:#083f50}.kor-column .metric-title span{color:#9fe3d8}.kor-column .metric-title b{color:#fff}.metric-row{padding:12px 16px;border-bottom:1px solid #e6efed}.metric-row:last-child{border-bottom:0}.metric-row strong{display:block;color:#164552;font-size:13px}.metric-row small{display:block;margin-top:3px;color:#5b747a;font-size:12px;line-height:1.38}.metric-footer{margin-top:14px;padding:12px 14px;border-radius:9px;background:#073a4b;color:#dcefed;font-size:12px;line-height:1.45}.metric-footer strong{color:#a8e6dc}@media(max-width:780px){.kpi-header,.metric-columns{display:block}.kpi-header p{margin-top:10px}.kor-column{margin-top:12px}.kpi-kor-2027{padding:16px}.quadrant{min-height:0}}`;
  document.head.appendChild(polish);
  const premium = document.createElement('style');
  premium.textContent = `
    #planning .priority-2027{background:#fff!important;border:1px solid #dce9e6!important;box-shadow:0 24px 60px rgba(8,48,58,.07)!important;padding:clamp(24px,3vw,42px)!important}
    #planning .priority-2027>h2{font-size:clamp(28px,3vw,42px);line-height:1.08;letter-spacing:-.035em;color:#123745}
    #planning .priority-2027>.intro{font-size:16px;max-width:900px}
    #planning .matrix-caption{margin:34px 0 12px;padding:0 4px;font-size:12px;letter-spacing:.13em;color:#3f6671}
    #planning .matrix-caption span{color:#087e7a}
    #planning .matrix-caption strong span{padding:0 10px;color:#0d938b}
    #planning .priority-matrix{gap:3px;background:#fff;border:1px solid #d3e3e1;border-radius:18px;overflow:hidden;padding:3px;box-shadow:0 15px 35px rgba(8,48,58,.08)}
    #planning .quadrant{border:0!important;border-radius:14px;min-height:240px;padding:25px 28px;box-shadow:none!important;transform:none!important;position:relative;overflow:hidden}
    #planning .quadrant:before{content:"";position:absolute;left:0;top:24px;bottom:24px;width:5px;border-radius:0 5px 5px 0;background:var(--accent)}
    #planning .quadrant.first{--accent:#008c7d;background:#e9f7f3}
    #planning .quadrant.phase{--accent:#477eaa;background:#ecf3fa}
    #planning .quadrant.fit{--accent:#b58b22;background:#fcf6e8}
    #planning .quadrant.stop{--accent:#d26558;background:#fcf0ed}
    #planning .quadrant .quadrant-tag{padding:0;background:transparent;color:var(--accent);font-size:12px;letter-spacing:.11em}
    #planning .quadrant h3{font-size:clamp(21px,2vw,28px);line-height:1.1;margin:12px 0 20px;letter-spacing:-.035em;color:#143b47}
    #planning .quadrant ul{list-style:none;padding:0;margin:0;font-size:15px;line-height:1.4;color:#31515a}
    #planning .quadrant li{position:relative;padding-left:20px}
    #planning .quadrant li:before{content:"";position:absolute;left:0;top:.55em;width:8px;height:8px;border-radius:50%;background:var(--accent)}
    #planning .quadrant li+li{margin-top:12px}
    #planning .kpi-kor-2027{margin-top:34px;padding:clamp(22px,3vw,38px);background:#082f40;border:0;border-radius:20px;box-shadow:0 22px 45px rgba(4,39,53,.18)}
    #planning .kpi-header{align-items:start;margin-bottom:24px}
    #planning .kpi-header .card-kicker{color:#83d8cf;font-size:12px}
    #planning .kpi-header h3{color:#fff;font-size:clamp(25px,2.7vw,35px);line-height:1.13;letter-spacing:-.03em;max-width:650px}
    #planning .kpi-header p{color:#c7dce0;font-size:14px;line-height:1.55}
    #planning .metric-columns{gap:12px}
    #planning .metric-column{border:1px solid rgba(255,255,255,.2);border-radius:13px;background:#fff}
    #planning .metric-title{padding:18px 21px;background:#e8f6f3}
    #planning .kor-column .metric-title{background:#dcebf3}
    #planning .metric-title span,#planning .kor-column .metric-title span{color:#087f78;font-size:12px}
    #planning .metric-title b,#planning .kor-column .metric-title b{color:#173c49;font-size:17px}
    #planning .metric-row{padding:13px 21px}
    #planning .metric-row strong{font-size:15px}
    #planning .metric-row small{font-size:13px;color:#546f76}
    #planning .metric-footer{margin-top:22px;padding:0;background:transparent;color:#d9e8e9;font-size:14px}
    @media(max-width:780px){#planning .priority-matrix{grid-template-columns:1fr}#planning .quadrant{min-height:0;padding:22px}#planning .kpi-header{display:block}#planning .kpi-header p{margin-top:14px}}
  `;
  document.head.appendChild(premium);

  const hero = document.querySelector('.hero');
  if (hero) {
    hero.querySelector('h1').textContent = 'Planejamento de Marketing 2027';
    hero.querySelector('p').textContent = 'Estudo e análise de evidências, mercado, entrevistas, dados públicos e coleta de informações.';
    hero.insertAdjacentHTML('beforeend', '<div class="hero-facts" aria-label="Escopo do estudo"><div><strong>13</strong><span>entrevistas</span></div><div><strong>04</strong><span>marcas</span></div><div><strong>05</strong><span>áreas internas</span></div><div><strong>02</strong><span>clientes-clínica</span></div></div>');
  }
  const overviewHeading = document.querySelector('#products .panel h2');
  if (overviewHeading && overviewHeading.textContent.includes('deixa de ser tabela')) {
    overviewHeading.textContent = 'Portfólio de fertilidade: desempenho, papel e decisões por marca.';
  }
  const overviewIntro = document.querySelector('#products .panel .intro');
  if (overviewIntro && !document.querySelector('.portfolio-map')) {
    overviewIntro.insertAdjacentHTML('afterend', `<div class="portfolio-map" aria-label="Navegação rápida por produto">
      <button type="button" data-product-jump="Clomid"><span class="portfolio-mark">C</span><span><small>Entrada e capilaridade</small><strong>Clomid</strong><em>Ampliar acesso com disciplina de valor</em></span></button>
      <button type="button" data-product-jump="Elonva"><span class="portfolio-mark">E</span><span><small>Conveniência clínica</small><strong>Elonva</strong><em>Provar seu papel no protocolo</em></span></button>
      <button type="button" data-product-jump="Puregon"><span class="portfolio-mark">P</span><span><small>Estimulação</small><strong>Puregon</strong><em>Defender ciência e continuidade</em></span></button>
      <button type="button" data-product-jump="Orgalutran"><span class="portfolio-mark">O</span><span><small>Proteção do ciclo</small><strong>Orgalutran</strong><em>Preservar valor e disponibilidade</em></span></button>
    </div>`);
    document.querySelectorAll('[data-product-jump]').forEach(button => button.addEventListener('click', () => {
      const label = button.dataset.productJump;
      const target = [...document.querySelectorAll('#products .prod-nav button, #products .chips button')].find(item => item.textContent.trim().toLowerCase().includes(label.toLowerCase()));
      if (target) { target.click(); target.scrollIntoView({behavior:'smooth',block:'center'}); }
    }));
  }
  const dashboardTheme = document.createElement('style');
  dashboardTheme.textContent = `
    :root{--navy:#102b3b;--teal:#087f78;--aqua:#17a297;--mint:#e8f3f0;--bg:#f3f6f5;--ink:#1c3741;--muted:#60747b;--line:#dbe5e3}
    body{background:#f3f6f5;color:#1c3741;font:16px/1.55 "Segoe UI",Arial,sans-serif}
    .hero{position:relative;overflow:hidden;min-height:330px;background:#102b3b!important;color:#fff;padding:31px max(5%,calc((100vw - 1380px)/2)) 77px!important}
    .hero:before{content:"";position:absolute;width:600px;height:600px;right:-120px;top:-260px;border:1px solid rgba(157,229,216,.16);border-radius:50%;box-shadow:0 0 0 85px rgba(157,229,216,.025),0 0 0 170px rgba(157,229,216,.025);pointer-events:none}
    .hero:after{content:"";position:absolute;right:8%;bottom:38px;width:220px;height:120px;background:linear-gradient(140deg,transparent 38%,rgba(35,184,163,.24) 39% 40%,transparent 41%),linear-gradient(160deg,transparent 52%,rgba(35,184,163,.35) 53% 54%,transparent 55%);opacity:.8;pointer-events:none}
    .hero .top,.hero h1,.hero p,.hero-facts{position:relative;z-index:1}
    .hero .top{color:#9bc8c7!important;font-size:11px;letter-spacing:.15em}
    .hero h1{max-width:950px!important;margin:39px 0 9px!important;color:#fff!important;font-size:clamp(35px,4vw,57px)!important;line-height:1.04!important;letter-spacing:-.047em!important}
    .hero p{max-width:850px!important;margin:0;color:#c9dddf!important;font-size:clamp(15px,1.2vw,18px)!important;line-height:1.5}
    .hero-facts{display:flex;flex-wrap:wrap;gap:0;margin-top:29px}
    .hero-facts div{min-width:155px;padding:0 23px;border-left:1px solid rgba(169,225,214,.28)}
    .hero-facts div:first-child{padding-left:0;border:0}.hero-facts strong{display:block;color:#d5f7ed;font-size:25px;line-height:1;font-weight:750}.hero-facts span{display:block;color:#a7c5c8;font-size:12px;letter-spacing:.04em;margin-top:4px}
    .portfolio-map{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin:24px 0 5px}
    .portfolio-map button{display:flex;align-items:flex-start;gap:13px;text-align:left;border:1px solid #d9e8e4;border-radius:11px;background:#f7fbf9;color:#183d45;padding:17px;cursor:pointer;transition:transform .18s,box-shadow .18s,border-color .18s;font:inherit}
    .portfolio-map button:hover,.portfolio-map button:focus-visible{transform:translateY(-3px);box-shadow:0 10px 24px rgba(19,74,76,.1);border-color:#7dc5b8;outline:none}
    .portfolio-map button:nth-child(2){background:#f2f7fb}.portfolio-map button:nth-child(3){background:#f5f7fc}.portfolio-map button:nth-child(4){background:#fcf7f4}
    .portfolio-mark{display:grid;place-items:center;flex:none;width:37px;height:37px;border-radius:9px;background:#087f78;color:#fff;font-weight:800}.portfolio-map button:nth-child(2) .portfolio-mark{background:#498eaf}.portfolio-map button:nth-child(3) .portfolio-mark{background:#6079ad}.portfolio-map button:nth-child(4) .portfolio-mark{background:#bf7463}
    .portfolio-map button>span:last-child{display:flex;flex-direction:column;gap:3px}.portfolio-map small{font-size:11px;text-transform:uppercase;letter-spacing:.08em;color:#658086;font-weight:800}.portfolio-map strong{font-size:19px;line-height:1.15}.portfolio-map em{font-style:normal;font-size:13px;line-height:1.35;color:#5b7178}
    .shell{max-width:1420px!important;margin:-31px auto 70px!important;padding:0 25px!important;position:relative;z-index:2}
    .nav{position:sticky;top:0;z-index:30;gap:2px;background:#fff!important;border:1px solid #dbe6e4!important;border-radius:12px!important;padding:7px!important;box-shadow:0 10px 28px rgba(11,43,51,.11)!important}
    .nav button{position:relative;background:transparent!important;color:#516a72!important;border:0!important;border-radius:8px!important;padding:12px 14px!important;font:700 13px/1.25 "Segoe UI",Arial,sans-serif!important}
    .nav button:hover{background:#edf5f3!important;color:#075d5a!important}.nav button.active{background:#e5f2ef!important;color:#075d5a!important;box-shadow:none!important}
    .nav button.active:after{content:"";position:absolute;left:15px;right:15px;bottom:5px;height:2px;background:#078f83;border-radius:2px}
    .panel{background:#fff!important;border:1px solid #dfe8e6!important;border-radius:13px!important;margin-top:18px!important;padding:clamp(24px,2.7vw,38px)!important;box-shadow:0 5px 19px rgba(18,49,56,.035)!important}
    .panel h2{font-size:clamp(26px,2.45vw,36px);line-height:1.14;color:#193942;letter-spacing:-.035em}
    .panel h3{color:#1d3d46}.eyebrow{color:#087f78!important;font-size:11px!important;letter-spacing:.14em}.intro{color:#49636b;font-size:16px!important;line-height:1.62}
    .box,.planning-products article,.pipe{background:#f8fbfa!important;border:1px solid #dfe9e6!important;border-radius:11px!important;box-shadow:none!important}
    .box p,.planning-products p{color:#49636b}
    .stat{background:#f3f8f6!important;border:1px solid #dceae6!important;color:#1c4449!important;border-radius:10px!important}
    .stat b{font-size:32px!important;color:#087f78!important;letter-spacing:-.04em}.stat span{color:#5c7579!important;font-size:13px!important}
    .bartrack{height:15px!important;background:#e8efee!important;border-radius:4px!important}.barfill{background:#07897e!important;border-radius:4px!important}
    .barfill.blue{background:#458ebc!important}.barfill.gold{background:#dcae45!important}.barfill.coral{background:#e7796e!important}.barvalue{color:#143f4b!important}
    .matrix th,.planning-table th,.heat .head{background:#143c4c!important}.matrix td:first-child{background:#f5faf8!important;color:#087f78!important}
    .heat .v1{background:#e7f2ef!important}.heat .v2{background:#acd8cf!important}.heat .v3{background:#218e83!important;color:#fff}
    .voice-head{background:#164655!important}.chips button.active,.prod-nav button.active,.interview-tabs button.active{background:#0a8077!important;border-color:#0a8077!important;color:#fff!important}
    .key{background:#eaf5f1!important;border-left-color:#10a194!important}
    #planning .planning-hero{background:#153e4d!important;border-color:#153e4d!important}#planning .planning-hero .eyebrow{color:#9ce5d9!important}
    #planning .kpi-kor-2027{background:#153e4d!important}
    .barrow{font-size:14px!important}.axisnote,.note{font-size:12px!important}
    @media(max-width:1050px){.portfolio-map{grid-template-columns:repeat(2,minmax(0,1fr))}}
    @media(max-width:780px){.hero{padding:24px 20px 64px!important;min-height:0}.hero h1{margin-top:27px!important}.hero:after{display:none}.hero-facts{display:grid;grid-template-columns:1fr 1fr;gap:13px 0}.hero-facts div{padding-left:14px;min-width:0}.hero-facts div:nth-child(odd){padding-left:0;border:0}.shell{padding:0 12px!important}.nav{top:0}.panel{padding:22px!important}.nav button{font-size:12px!important}.portfolio-map{grid-template-columns:1fr}}
  `;
  document.head.appendChild(dashboardTheme);

  const contrast = document.createElement('style');
  contrast.textContent = `
    #netnography .net-hero{background:#102b3b!important;color:#fff!important}
    #netnography .net-hero h1{color:#fff!important;text-shadow:none!important}
    #netnography .net-hero p{color:#d8e8e9!important}
    #netnography .net-hero p b{color:#fff!important}
    #netnography .net-hero .eyebrow{color:#92dfd3!important}
    #netnography .net-hero .net-rule{background:#fff!important;color:#24434b!important}
    #netnography .net-hero .net-rule b{color:#007f78!important}
    #netnography .net-hero .net-rule span{color:#385b64!important}
  `;
  document.head.appendChild(contrast);

  const swot = {
    Clomid: {
      role:'Capilaridade e entrada no portfólio',
      strength:['Crescimento de +70% no recorte interno, acima do mercado citado (+32%).','Presença de canal e share de prescrição de 54% no material interno.','Marca capaz de ampliar a conversa sobre fertilidade fora da alta complexidade.'],
      weakness:['Diferença entre share de prescrição (54%) e de unidades (46%) exige entender conversão e disponibilidade.','Dependência de preço, varejo e execução de distribuidores pode diluir valor.','Menor conexão espontânea com a arquitetura de ciclo das demais marcas.'],
      opportunity:['Mapear lacunas regionais de distribuição, sell-out e ruptura.','Apoiar o prescritor elegível com conteúdo aprovado e encaminhamento adequado.','Usar a capilaridade para criar ponte de educação e identificação precoce da jornada.'],
      threat:['Indux e alternativas locais competem por preço, canal e presença.','Erosão de preço líquido pode gerar crescimento sem ganho de margem.','Ruptura ou comunicação fora do contexto clínico pode comprometer confiança.'],
      decision:'Priorizar cobertura qualificada e disponibilidade; acompanhar prescrição, unidades, sell-out, preço líquido e margem.'
    },
    Elonva: {
      role:'Diferenciação e experiência na fase inicial',
      strength:['Proposta de simplificação da fase inicial do ciclo para perfis elegíveis.','Papel distinto dentro de um portfólio que pode combinar Elonva e Puregon.','Sinal interno de aproximadamente 19% de share de FSH citado no overview.'],
      weakness:['A conveniência ainda precisa ser traduzida em confiança de protocolo e adoção por conta.','Potencial concentrado em contas e perfis específicos; não é argumento universal.','Risco de a narrativa isolada criar percepção de canibalização com Puregon.'],
      opportunity:['Discussões de caso e educação da equipe em contas com barreira clínica.','Materiais de jornada que deem clareza ao médico, enfermagem e paciente.','Segmentar contas por protocolo, abertura à mudança e experiência desejada.'],
      threat:['Gonal-f, Rekovelle, Fostimon e opções com LH/hMG pressionam a escolha.','Crenças clínicas consolidadas resistem a argumentos de conveniência isolados.','Superpromessa de benefício pode gerar risco de compliance e perda de credibilidade.'],
      decision:'Testar adoção em contas elegíveis com próxima ação registrada; medir penetração, recompra e uso por ciclo.'
    },
    Puregon: {
      role:'Continuidade, ajuste e profundidade do ciclo',
      strength:['FSH diário e ajustável com papel complementar à arquitetura Elonva + Puregon.','Sinal de +26% em Full Fidelize no recorte interno.','Organon FSH cresce +19% enquanto a categoria citada recua 7%.'],
      weakness:['Percepção de commodity e pressão de preço em parte das contas.','Dependência de forecast, cadeia fria, validade e abastecimento consistentes.','Lacunas de materiais e evidência atualizada foram apontadas nas entrevistas.'],
      opportunity:['Transformar complementaridade com Elonva em narrativa de ciclo aprovada.','Treinar equipe e demonstrar rotina e economia do ciclo por conta.','Usar dados de mix e Full Fidelize para orientar expansão sustentável.'],
      threat:['Gonal-f, Rekovelle, Fostimon e hMG/LH concorrem em ciência e preço.','Desconto como único motor de escolha ameaça margem e fidelização.','Ruptura ou validade curta podem desfazer demanda construída no campo.'],
      decision:'Gerir mix, unidades por ciclo, margem e ruptura nas contas prioritárias; validar o papel clínico em discussão científica.'
    },
    Orgalutran: {
      role:'Defesa de valor no protocolo antagonista',
      strength:['Share de 72% reportado no recorte interno da categoria.','Queda da marca (−13%) menor que a da categoria (−16%) no mesmo material.','Experiência operacional e seringa pronta são argumentos de rotina relatados.'],
      weakness:['Exposição a uma categoria em retração; crescimento absoluto não pode ser presumido.','Uso condicionado ao protocolo e ao momento exato do ciclo.','Necessidade de monitorar desconto, estoque e adesão por clínica.'],
      opportunity:['Mapear clínicas que mantêm protocolo antagonista e defender contas de maior valor.','Treinar aplicação, calendário e disponibilidade com a equipe clínica.','Criar alerta precoce de queda de share, ruptura e mudança de protocolo.'],
      threat:['Cetrotide e Fertessa disputam a escolha em contas relevantes.','Adoção de PPOS/progesterona oral pode reduzir a necessidade da categoria.','Resposta exclusivamente por preço pode acelerar erosão de valor.'],
      decision:'Defender participação e preço onde o antagonista permanece; acompanhar protocolos, unidades por ciclo e disponibilidade.'
    }
  };
  const productsPage = document.querySelector('#products');
  if (productsPage && !productsPage.querySelector('.swot-section')) {
    const swotPanel = document.createElement('section');
    swotPanel.className='panel swot-section';
    swotPanel.innerHTML=`<div class="eyebrow">Síntese estratégica por marca</div><h2>SWOT do portfólio de fertilidade.</h2><p class="intro">Uma leitura para orientar prioridades de 2027. Forças e fraquezas refletem o overview interno e as entrevistas; oportunidades e ameaças são hipóteses estratégicas a validar por conta, protocolo e mercado.</p><div class="swot-tabs" role="tablist" aria-label="Escolha uma marca"></div><div class="swot-content" role="tabpanel"></div><p class="swot-source">Base: overview interno de novembro de 2026, entrevistas e benchmark já apresentados neste dashboard. Percentuais pertencem aos recortes citados; não representam uma base única de mercado.</p>`;
    productsPage.appendChild(swotPanel);
    const tabs=swotPanel.querySelector('.swot-tabs'), content=swotPanel.querySelector('.swot-content');
    const items=[['strength','Forças','Ambiente interno · sustentar'],['weakness','Fraquezas','Ambiente interno · resolver'],['opportunity','Oportunidades','Ambiente externo · capturar'],['threat','Ameaças','Ambiente externo · monitorar']];
    const render=name=>{
      const item=swot[name];
      content.innerHTML=`<div class="swot-role"><span>${name}</span><strong>${item.role}</strong></div><div class="swot-grid">${items.map(([key,title,label])=>`<article class="swot-card ${key}"><div class="swot-card-head"><small>${label}</small><h3>${title}</h3></div><ul>${item[key].map(point=>`<li>${point}</li>`).join('')}</ul></article>`).join('')}</div><div class="swot-decision"><small>Decisão sugerida para 2027</small><p>${item.decision}</p></div>`;
      tabs.querySelectorAll('button').forEach(button=>{const active=button.dataset.swot===name;button.classList.toggle('active',active);button.setAttribute('aria-selected',String(active));});
    };
    Object.keys(swot).forEach(name=>{const button=document.createElement('button');button.type='button';button.dataset.swot=name;button.role='tab';button.textContent=name;button.addEventListener('click',()=>render(name));tabs.appendChild(button);});
    render('Clomid');
  }
  const swotStyle=document.createElement('style');
  swotStyle.textContent=`
    .swot-section{margin-top:28px!important}.swot-section>.intro{max-width:1000px}.swot-tabs{display:flex;gap:7px;flex-wrap:wrap;margin:26px 0 16px;padding:5px;background:#eef4f2;border-radius:10px;width:max-content;max-width:100%}
    .swot-tabs button{border:0;background:transparent;color:#4c6870;padding:10px 20px;border-radius:7px;font:800 14px "Segoe UI",Arial,sans-serif;cursor:pointer}.swot-tabs button.active{background:#fff;color:#087f78;box-shadow:0 2px 8px rgba(20,60,60,.09)}.swot-tabs button:focus-visible{outline:2px solid #087f78}
    .swot-role{display:flex;align-items:baseline;gap:14px;border-bottom:1px solid #dce8e4;padding:4px 0 15px;margin-bottom:15px}.swot-role span{font-size:25px;color:#173943;font-weight:800}.swot-role strong{font-size:14px;color:#678087;font-weight:600}
    .swot-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}.swot-card{border:1px solid #dce7e4;border-radius:11px;background:#fff;overflow:hidden}
    .swot-card-head{padding:16px 20px;background:#e9f5f1;border-bottom:1px solid #dce7e4}.swot-card.weakness .swot-card-head{background:#f1f4f9}.swot-card.opportunity .swot-card-head{background:#eef5fa}.swot-card.threat .swot-card-head{background:#fbf2ed}
    .swot-card-head small{display:block;color:#5e777e;font-size:11px;letter-spacing:.09em;text-transform:uppercase;font-weight:800}.swot-card-head h3{margin:4px 0 0!important;font-size:21px!important;color:#173943!important}.swot-card ul{list-style:none;margin:0;padding:6px 20px 15px}
    .swot-card li{position:relative;padding:10px 0 10px 19px;border-bottom:1px solid #edf2f0;color:#3d5961;font-size:14px;line-height:1.48}.swot-card li:last-child{border-bottom:0}.swot-card li:before{content:"";position:absolute;left:0;top:18px;width:7px;height:7px;border-radius:50%;background:#0c9989}.swot-card.weakness li:before{background:#6d84aa}.swot-card.opportunity li:before{background:#408fbc}.swot-card.threat li:before{background:#d17c65}
    .swot-decision{margin-top:14px;padding:20px 23px;border-radius:10px;background:#173f4d;color:#fff}.swot-decision small{color:#a9e5dc;text-transform:uppercase;font-size:11px;letter-spacing:.1em;font-weight:800}.swot-decision p{margin:5px 0 0;font-size:16px;line-height:1.45}.swot-source{font-size:12px;color:#687e82;margin:17px 0 0}
    @media(max-width:720px){.swot-grid{grid-template-columns:1fr}.swot-role{display:block}.swot-role strong{display:block;margin-top:3px}.swot-tabs{width:100%;overflow:auto;flex-wrap:nowrap}.swot-tabs button{white-space:nowrap}}
  `;
  document.head.appendChild(swotStyle);
  const expansion=document.createElement('script');
  expansion.src='/planning-expansion-v37.js?v=38';
  expansion.onload=()=>{const story=document.createElement('script');story.src='/planning-story-v38.js';document.body.appendChild(story);};
  document.body.appendChild(expansion);
})();
