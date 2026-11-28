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

  const dashboardTheme = document.createElement('style');
  dashboardTheme.textContent = `
    :root{--navy:#203e65;--teal:#4979d1;--aqua:#5a8cf0;--mint:#e7f4f0;--bg:#f3f6fc;--ink:#203449;--muted:#65788e;--line:#dfe7f2}
    body{background:#f3f6fc;color:#203449;font-family:"Segoe UI",Arial,sans-serif;font-size:16px}
    .hero{background:linear-gradient(110deg,#7195e8 0%,#6688dc 55%,#5577cb 100%)!important;padding:26px max(5%,calc((100vw - 1420px)/2)) 70px!important;box-shadow:inset 0 -1px rgba(255,255,255,.2)}
    .hero .top{color:#edf4ff!important;font-size:12px!important;letter-spacing:.1em}
    .hero h1{font-size:clamp(28px,3.1vw,43px)!important;line-height:1.12!important;max-width:1120px!important;margin:32px 0 12px!important;letter-spacing:-.032em!important;color:#fff!important}
    .hero p{max-width:1120px!important;color:#eaf1ff!important;font-size:16px!important;line-height:1.5!important}
    .shell{max-width:1500px!important;padding:0 clamp(14px,2.2vw,30px)!important;margin-top:-33px!important}
    .nav{position:sticky;top:8px;z-index:20;gap:3px;border:1px solid #dce5f2!important;border-radius:12px!important;box-shadow:0 10px 26px rgba(28,57,99,.12)!important;padding:7px!important;background:#fff!important}
    .nav button{font-family:inherit;font-size:14px!important;border-radius:8px!important;padding:12px 14px!important;color:#53677d!important}
    .nav button:hover{background:#edf3ff!important;color:#294d85!important}
    .nav button.active{background:#5d83dc!important;color:#fff!important;box-shadow:0 3px 8px rgba(56,100,183,.2)}
    .panel{background:#fff!important;border:1px solid #e0e8f2!important;border-radius:12px!important;box-shadow:0 5px 18px rgba(31,59,98,.045);padding:clamp(22px,2.2vw,32px)!important;margin-top:16px!important}
    .panel h2{color:#203449;font-size:clamp(24px,2.2vw,33px);letter-spacing:-.025em}
    .panel h3{color:#24435f}
    .eyebrow{color:#4774c4!important;font-size:12px!important;letter-spacing:.11em}
    .intro{color:#4f6579;font-size:16px!important;line-height:1.58}
    .box,.planning-products article,.pipe{border:1px solid #e1e9f3!important;border-radius:10px!important;background:#f8faff!important;box-shadow:none!important}
    .box p,.planning-products p{color:#546b7d}
    .stat{background:#edf3ff!important;border:1px solid #dce7f8!important;border-radius:10px!important;color:#24435f!important}
    .stat b{color:#5d83dc!important;font-size:32px!important;letter-spacing:-.04em}
    .stat span{color:#536b83!important;font-size:13px!important}
    .bartrack{background:#e8eef8!important;border-radius:4px!important;height:16px!important}
    .barfill{background:#7597e9!important;border-radius:4px!important}
    .barfill.blue{background:#9eb8f0!important}.barfill.gold{background:#e0bd67!important}.barfill.coral{background:#e58b81!important}
    .barvalue{color:#325ba0!important}
    .matrix th,.planning-table th,.heat .head{background:#5477bd!important}
    .matrix td:first-child{color:#3c69b8!important;background:#f4f7fd!important}
    .heat .v1{background:#eef4fc!important}.heat .v2{background:#c8dcf6!important}.heat .v3{background:#6c92da!important;color:#fff}
    .voice-head{background:linear-gradient(110deg,#486ba9,#668bdd)!important}
    .chips button.active,.prod-nav button.active,.interview-tabs button.active{background:#5d83dc!important;border-color:#5d83dc!important;color:#fff!important}
    .key{background:#edf4fd!important;border-left-color:#7698e7!important}
    .priority-2027{border-color:#dce5f2!important}
    #planning .planning-hero{background:linear-gradient(115deg,#345c9c,#6587d6)!important;border-color:#577cc4!important}
    #planning .planning-hero .eyebrow{color:#dce9ff!important}
    #planning .planning-hero .strategy-grid article{border-color:rgba(255,255,255,.42)!important}
    #planning .kpi-kor-2027{background:linear-gradient(125deg,#244b84,#3e67aa)!important}
    @media(max-width:780px){.hero{padding:20px 18px 62px!important}.hero h1{margin-top:22px!important}.nav{top:0}.panel{padding:20px!important}.shell{padding:0 12px!important}}
  `;
  document.head.appendChild(dashboardTheme);
})();
