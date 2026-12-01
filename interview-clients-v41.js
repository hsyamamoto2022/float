(() => {
  const $ = (s, root=document) => root.querySelector(s);
  const areas = $('#areas'), clients = $('#interviewClientView');
  if (!areas || !clients || areas.dataset.clientsV41) return;
  areas.dataset.clientsV41 = '1';

  // The two additions are external clinical customers, not internal areas or field representatives.
  const heroStats = $('.hero-stats, .hero-metrics, [aria-label="Escopo do estudo"]');
  if (heroStats) {
    const interview = [...heroStats.querySelectorAll('strong,b')].find(x => x.textContent.trim() === '13');
    const customers = [...heroStats.querySelectorAll('strong,b')].find(x => x.textContent.trim() === '02');
    if (interview) interview.textContent = '15';
    if (customers) customers.textContent = '04';
    const last=customers?.nextElementSibling;
    if (last) last.textContent='clientes da prática';
  }
  const home = $('#home') || $('.interview-consolidated',areas);
  const homeStats = home?.querySelector('.grid.g4');
  if (homeStats) homeStats.innerHTML = '<div class="stat"><b>05</b><span>áreas internas</span></div><div class="stat"><b>01</b><span>diretoria</span></div><div class="stat"><b>05</b><span>consultores de campo</span></div><div class="stat"><b>04</b><span>clientes: clínica e consultório</span></div>';
  const homeIntro = home?.querySelector('.panel .intro');
  if (homeIntro) homeIntro.innerHTML = 'As <b>cinco áreas</b> e a <b>diretoria</b> trazem decisões internas; os <b>cinco consultores</b> descrevem a prática no território. As <b>quatro vozes externas</b> incluem uma diretora técnica, um CEO de rede, um diretor médico de clínica e um especialista com consultório e participação em laboratório. São perspectivas distintas sobre protocolo, experiência, acesso e sustentabilidade.';
  if (homeStats) homeStats.querySelectorAll('.stat span').forEach(x=>x.style.fontSize='13px');

  const cons = $('.interview-consolidated', areas);
  if (cons) {
    const eye = $('.eyebrow',cons), h2 = $('h2',cons), p = $('.intro',cons);
    if (eye) eye.textContent = 'Leitura transversal do estudo · 15 entrevistas';
    if (h2) h2.textContent = 'Visão consolidada: o que 11 vozes internas e de campo encontram em quatro perspectivas de clientes.';
    if (p) p.textContent = 'O estudo reúne 5 áreas, 1 diretoria, 5 consultores de campo e 4 clientes da prática clínica. A síntese identifica convergências, mas preserva divergências entre médicos e separa relato individual de conclusão de mercado.';
  }
  const roster = $('.area-interviewees',areas);
  if (roster) {
    const eye = $('.eyebrow',roster), h3 = $('h3',roster), scope = $('.interview-scope',roster);
    if (eye) eye.textContent = '15 entrevistas no total';
    if (h3) h3.textContent = '5 áreas entrevistadas · 1 diretoria · 5 consultores de campo · 4 clientes da prática clínica';
    if (scope) scope.innerHTML = '<span><b>05</b> áreas</span><span><b>01</b> diretoria</span><span><b>05</b> campo</span><span><b>04</b> clientes</span>';
  }
  const tab = areas.querySelector('[data-view="client"]');
  if (tab) tab.innerHTML = 'Visão clientes · clínica e consultório <small>04</small>';
  const panel = $('.interview-segment-panel',clients);
  if (panel) {
    const eye=$('.eyebrow',panel),h2=$('h2',panel),p=$('.intro',panel);
    if(eye) eye.textContent='CLIENTES · 04 ENTREVISTAS';
    if(h2) h2.textContent='Quatro decisões externas: direção assistencial, rede, clínica e consultório.';
    if(p) p.textContent='Dra. Altina descreve a rotina da Arte Fértil; Fábio Iwai traz a economia e a governança de uma rede; Dr. Leonardo Meyer relata a operação da Fertibaby; Dr. Vamberto Maia Filho contrapõe a visão de consultório e sua experiência com laboratório. As opiniões sobre marcas não são equivalentes a evidência clínica comparativa.';
  }

  const add = (after, html) => { const node=document.createElement('details');node.className='complementary-card v41-client';node.open=false;node.innerHTML=html;after.insertAdjacentElement('afterend',node);return node; };
  const ceo = $('.ceo-clinic-card',clients) || $('.complementary-card',clients);
  if (ceo && !$('.v41-client',clients)) {
    const leonardo = add(ceo, `
      <summary><span>Cliente · direção médica de clínica</span><b>Dr. Leonardo Meyer</b><small>Diretor da Fertibaby · Belo Horizonte (MG) · entrevista de 30/11/2026</small></summary>
      <div class="v41-profile"><b>A leitura central</b><p>O tratamento é definido pela causa clínica; entre opções consideradas adequadas, custo e facilidade de administração mudam a escolha. Ele vê a clínica como destino de casais que já passaram por outros profissionais e relata aumento de preservação e de casais homoafetivos femininos em sua prática.</p><a href="https://fertibaby.com.br/team/dr-leonardo-meyer/" target="_blank" rel="noopener noreferrer">Perfil profissional da clínica ↗</a></div>
      <div class="v41-insights">
        <article><small>ACESSO · 4:31–5:02 / 23:04–24:07</small><h4>Custo e deslocamento tiram pessoas da jornada.</h4><p>Relata desistência por preço e pelas visitas repetidas de pacientes de outras cidades a Belo Horizonte. Defende combinar eficiência clínica com formas de reduzir barreiras econômicas.</p><b>Decisão para 2027</b><span>Testar orientação pré-consulta e navegação remota com clínicas, medindo comparecimento e continuidade. Não inferir prevalência nacional a partir da entrevista.</span></article>
        <article><small>PROTOCOLO · 5:42–8:37 / 13:57–16:38</small><h4>Personalização vem antes da comparação de marcas.</h4><p>Segurança e eficácia são critérios de entrada; depois pesam custo, manuseio e número de aplicações. Na prática relatada, tende a considerar FSH+LH em pacientes acima de 35 anos e FSH puro em mais jovens; reconhece que a literatura não fecha consenso nem reproduz sempre sua experiência.</p><b>Decisão para 2027</b><span>Construir discussão de casos por perfil, com revisão Médica; não converter preferência individual em regra terapêutica.</span></article>
        <article><small>ELONVA E CONCORRÊNCIA · 9:57–17:21</small><h4>Conveniência pode ter valor econômico concreto.</h4><p>Ele relata uso favorável de Elonva por custo-benefício e menos aplicações para pacientes elegíveis; cita Merional pelo custo e Pergoveris pela facilidade de uso, segundo a realidade de sua clínica.</p><b>Decisão para 2027</b><span>Testar em contas o valor da experiência e do custo por ciclo com dados locais aprovados. A comparação de preço é relato da conta, não levantamento de mercado.</span></article>
        <article><small>PARCERIA E JORNADA · 18:36–27:22</small><h4>A clínica quer ferramentas para operar melhor.</h4><p>Valoriza visita técnica a clínicas e conteúdo útil sobre gestão e jornada. Propõe acompanhamento interativo das etapas e aplicações para reduzir insegurança; pede que ginecologistas conversem mais cedo sobre planos reprodutivos.</p><b>Decisão para 2027</b><span>Pilotar conteúdo de orientação e suporte à clínica, com validação de privacidade, Médica e compliance; medir uso e erros percebidos, não prometer resultado clínico.</span></article>
      </div><div class="v41-bottom"><b>Por produto</b><p><strong>Elonva:</strong> conveniência e custo-benefício percebidos na conta. <strong>Puregon:</strong> alternativa de FSH puro, sem preferência específica aprofundada. <strong>Orgalutran e Clomid:</strong> não houve avaliação individual suficiente para inferir posicionamento. Registrar essas lacunas.</p></div>`);
    add(leonardo, `
      <summary><span>Cliente · especialista de consultório</span><b>Dr. Vamberto Maia Filho</b><small>Reprodução humana; consultório próprio e sócio de laboratório · entrevista de 01/12/2026</small></summary>
      <div class="v41-profile"><b>A leitura central</b><p>O preço final e a possibilidade de a paciente iniciar o tratamento norteiam sua escolha entre alternativas que considera clinicamente adequadas. Defende autonomia médica, transparência no repasse de condições comerciais e aprendizado por casos reais entre profissionais.</p><a href="https://vambertomaia.com/dr-vamberto-maia-filho/" target="_blank" rel="noopener noreferrer">Perfil profissional público ↗</a></div>
      <div class="v41-insights">
        <article><small>ACESSO · 10:43–17:49 / 26:14–33:14</small><h4>O custo pode anular a conveniência.</h4><p>Aponta preço como principal barreira em sua prática e descreve como custos de medicamento, insumos e tributos se acumulam. Diz preferir negociar redução de aquisição para repassar economia à paciente, em vez de incentivos vinculados à prescrição.</p><b>Decisão para 2027</b><span>Separar proposta econômica para a clínica de qualquer influência sobre conduta. Avaliar preço final, transparência e acesso com Jurídico e Compliance.</span></article>
        <article><small>PUREGON · 18:20–23:49</small><h4>Flexibilidade de dose é um valor concreto.</h4><p>Relata usar Puregon e Fostimon pelo custo; prefere Puregon quando necessita ajustar doses em incrementos menores. Diz gostar de FSH recombinante, mas a escolha real sofre restrição orçamentária.</p><b>Decisão para 2027</b><span>Investigar em quais perfis a flexibilidade operacional importa, com comparação técnica aprovada e custo real da conta.</span></article>
        <article><small>ELONVA · 18:31–19:29</small><h4>Uma aplicação não vence toda objeção.</h4><p>Reconhece a vantagem de uma aplicação inicial e intervalo maior, mas relata experiência pessoal desfavorável de resposta, e por isso não o utiliza. Essa percepção contrasta com a de Leonardo.</p><b>Decisão para 2027</b><span>Mapear a objeção clínica antes da ativação; discutir evidência e elegibilidade com Médica. Não tratar a discordância como prova de eficácia superior ou inferior.</span></article>
        <article><small>EDUCAÇÃO E EXPERIÊNCIA · 35:21–45:28</small><h4>Casos e observação prática superam aula genérica.</h4><p>Propõe encontros entre médicos experientes e jovens para discutir casos, além de imersões em serviços e na produção. Sugere narrativas audiovisuais da jornada da paciente; a viabilidade de qualquer patrocínio, consentimento e mensagem depende de revisão formal.</p><b>Decisão para 2027</b><span>Priorizar pequenos encontros de caso e aprendizagem entre pares; avaliar conteúdo de jornada com governança, sem associação promocional indevida.</span></article>
      </div><div class="v41-bottom"><b>Por produto</b><p><strong>Puregon:</strong> dose ajustável e custo na sua prática. <strong>Elonva:</strong> objeção de resposta individual apesar da conveniência. <strong>Orgalutran e Clomid:</strong> sem avaliação individual suficiente nesta transcrição. <strong>FSH+LH:</strong> preferência pessoal em parte das pacientes acima de 35 anos, não consenso clínico.</p></div>`);
  }

  const perspective = $('.k40-interviews',areas);
  if (perspective) {
    const title=$('h2',perspective),small=$('small',perspective),clientsArticle=[...perspective.querySelectorAll('.k40-perspectives article')].at(-1);
    if(title) title.textContent='Três origens de evidência; quatro clientes com escolhas diferentes.';
    if(small) small.textContent='LEITURA EXECUTIVA · 15 ENTREVISTAS';
    if(clientsArticle) clientsArticle.innerHTML='<small>CLIENTES · 4 ENTREVISTAS</small><h3>Uma necessidade comum, respostas clínicas diferentes</h3><p>Altina, Iwai, Leonardo e Vamberto convergem na importância do acesso e da jornada, mas não usam o mesmo critério de decisão. Leonardo descreve valor em Elonva por conveniência e custo-benefício; Vamberto reconhece a conveniência, mas relata resposta insatisfatória em sua prática. A liderança de rede acrescenta autonomia médica e economia da operação.</p><b>Implicação:</b> segmentar médico e clínica pela barreira real; não vender preferência individual como consenso.';
  }
  const recurrence = $('.interview-recurrence',areas);
  if (recurrence) {
    const h2=$('h2',recurrence),intro=$('.intro',recurrence),chart=$('.box',recurrence);
    if(h2) h2.textContent='Temas recorrentes nas 15 entrevistas.';
    if(intro) intro.textContent='Contagem incremental: mantivemos a codificação anterior de treze entrevistas e classificamos separadamente as duas novas transcrições. Presença significa que o tema apareceu, não intensidade, consenso, causalidade ou importância financeira.';
    const rows=[['Ações / coordenação',15,'','Leonardo: suporte de jornada e parceria; Vamberto: formato de formação e relação com indústria.'],['Paciente / acesso',14,'','Ambos: custo e acesso; Leonardo também deslocamento.'],['Portfólio e estratégia',14,'','Ambos: escolhas distintas de FSH, LH e marca por perfil.'],['Eventos e conteúdo',14,'','Ambos: visitas/imersões e discussão prática entre profissionais.'],['Ciência e protocolos',13,'blue','Ambos: idade, conduta e critérios clínicos, com ressalvas sobre generalização.'],['Dados e segmentação',10,'gold','Leonardo: personalização por perfil; Vamberto não discute segmentação de contas ou indicadores.'],['Canal / abastecimento',8,'coral','Vamberto: aquisição e repasse de preço; Leonardo não discute abastecimento ou canal.']];
    if(chart) chart.innerHTML='<h3>Recorrência temática nas 15 entrevistas</h3>'+rows.map(([label,n,color,proof])=>`<div class="barrow" title="${proof}"><span>${label}</span><div class="bartrack"><div class="barfill ${color}" style="width:${(n/15*100).toFixed(1)}%"></div></div><b class="barvalue">${n}/15</b></div>`).join('')+'<p class="axisnote">Base anterior de treze entrevistas + codificação das duas novas. Passe sobre cada linha para ver a justificativa incremental. A classificação é qualitativa e auditável pelas transcrições, não estatística.</p>';
  }

  const planning=$('#planning');
  if(planning){
    const source=$('.s39-source',planning);if(source)source.textContent='Base qualitativa: 15 entrevistas (5 áreas, 1 diretoria, 5 campo, 4 clientes). Relatos dos dois novos especialistas divergem sobre Elonva; são hipóteses de segmentação e educação, não claims. Validar recortes quantitativos e mensagens antes de uso externo.';
    const learn=$('#s39-learn',planning);
    if(learn&&!$('.v41-planning',learn)){const e=document.createElement('div');e.className='v41-planning';e.innerHTML='<div><small>NOVA EVIDÊNCIA · 2 MÉDICOS CLIENTES</small><b>Custo não é uma objeção homogênea.</b><p>Leonardo pondera preço, manejo e deslocamento; Vamberto privilegia o preço final que viabiliza o ciclo. Uma proposta de experiência só gera valor quando cabe na economia da paciente e da clínica.</p></div><div><small>DIVERGÊNCIA QUE ORIENTA O PLANO</small><b>Elonva exige diagnóstico de barreira por prescritor.</b><p>Leonardo valoriza conveniência e custo-benefício; Vamberto relata não usar a marca pela resposta observada na própria prática. Prioridade: ouvir a razão de uso ou não uso, discutir evidência aprovada e medir comportamento por conta.</p></div><div><small>ATIVAÇÃO 2027</small><b>Educação precoce + apoio operacional.</b><p>Ginecologistas precisam abordar planos reprodutivos mais cedo; clínicas valorizam discussão de casos, imersão entre pares e orientação da paciente ao longo do ciclo. Pilotos devem ter dono, limite de mensagem e indicador.</p></div>';learn.appendChild(e);}
  }
  const overview=$('#products');
  if(overview&&!$('.v41-overview',overview)){const sec=document.createElement('section');sec.className='panel v41-overview';sec.innerHTML='<div class="eyebrow">VOZES CLIENTES · 4 ENTREVISTAS</div><h2>O mesmo produto encontra critérios diferentes de escolha.</h2><p class="intro">Estas observações atualizam hipóteses de conta; não substituem bula, estudo comparativo ou dados de mercado.</p><div class="v41-overview-grid"><article><small>ELONVA</small><b>Conveniência com objeções específicas</b><p>Leonardo valoriza menos aplicações e custo-benefício em sua clínica. Vamberto reconhece a facilidade, mas relata não utilizar por sua experiência de resposta. Identificar perfil e objeção antes de abordar.</p></article><article><small>PUREGON</small><b>Flexibilidade para ajustar dose</b><p>Vamberto prefere a possibilidade de incrementos menores quando compara com apresentações de dose fixa. Essa vantagem operacional relatada precisa de enquadramento técnico aprovado.</p></article><article><small>ORGALUTRAN E CLOMID</small><b>Sem nova conclusão individual</b><p>As duas transcrições não aprofundam essas marcas. Manter as leituras do overview interno sem atribuir aos médicos uma avaliação que não fizeram.</p></article></div></section>';overview.appendChild(sec);}
  const csd=$('#csd');
  if(csd&&!$('.v41-csd',csd)){const sec=document.createElement('section');sec.className='panel v41-csd';sec.innerHTML='<div class="eyebrow">MATRIZ CSD · NOVA EVIDÊNCIA CLIENTE</div><h2>Uma divergência útil para o workshop.</h2><div class="v41-overview-grid"><article><small>CERTEZA DOCUMENTAL</small><b>Há critérios diferentes nas duas práticas entrevistadas.</b><p>Leonardo relata valor de Elonva; Vamberto relata não uso apesar da conveniência. Puregon é citado por Vamberto pela flexibilidade de ajuste.</p></article><article><small>SUPOSIÇÃO A TESTAR</small><b>Objeção clínica e barreira de custo pedem intervenções diferentes.</b><p>Um caso discutido com pares pode ser relevante para a primeira; uma avaliação transparente da economia do ciclo, para a segunda.</p></article><article><small>DÚVIDA ESTRATÉGICA</small><b>Quais segmentos se parecem com cada prática?</b><p>Mapear por médico, protocolo, perfil atendido e motivo de preferência antes de definir investimento. O workshop deve escolher como testar, não decidir eficácia por votação.</p></article></div>';csd.appendChild(sec);}
  const analytics=$('#analytics');
  if(analytics){
    const paragraphs=[...analytics.querySelectorAll('p')];
    const unit=paragraphs.find(x=>x.textContent.includes('12/13'));
    if(unit)unit.innerHTML='<strong>Unidade:</strong> número de entrevistas em que o tema apareceu. “14/15” significa presença em quatorze das quinze entrevistas; não é medida de impacto financeiro nem de concordância entre elas.';
    const intro=paragraphs.find(x=>x.textContent.includes('10 entrevistas'));
    if(intro)intro.textContent='Os gráficos combinam dados do overview interno e a codificação temática das 15 entrevistas. Os indicadores de mercado têm denominadores distintos; as contagens qualitativas mostram recorrência de assunto, não tamanho de oportunidade ou força de evidência clínica.';
  }
  const journeys=$('#journeys');
  if(journeys&&!$('.v41-journeys',journeys)){
    const sec=document.createElement('section');sec.className='panel v41-journeys';sec.innerHTML='<div class="eyebrow">JORNADAS · EVIDÊNCIA DE CLIENTES</div><h2>Três fricções que mudam o desenho da trilha.</h2><p class="intro">As entrevistas de Leonardo e Vamberto mostram onde a experiência se rompe, sem quantificar prevalência. Os horários remetem às transcrições anexadas ao estudo.</p><div class="v41-overview-grid"><article><small>PACIENTE · ANTES E DURANTE</small><b>Chegada tardia, distância e custo</b><p>Leonardo descreve casais que chegam após outras tentativas, dificuldade de deslocamento para visitas repetidas e desistência por preço (2:12–5:02). Vamberto aponta custo como obstáculo dominante na própria prática (10:43–14:11). Uma trilha útil precisa preparar a conversa, reduzir deslocamentos evitáveis e esclarecer custos sem prometer um tratamento mais barato clinicamente inadequado.</p></article><article><small>MÉDICO · ESCOLHA POR PERFIL</small><b>Uma decisão com pesos variáveis</b><p>Leonardo pondera causa, custo e facilidade de administração (5:42–8:37); Vamberto valoriza ajuste de dose de Puregon e relata objeção específica a Elonva (18:20–23:49). A jornada do prescritor deve começar pelo diagnóstico de perfil e objeção, não por uma progressão uniforme entre marcas.</p></article><article><small>EQUIPE E INDÚSTRIA · CONTINUIDADE</small><b>Orientação em cada etapa</b><p>Leonardo sugere acompanhamento interativo das aplicações para reduzir insegurança (21:07–22:25). Ambos valorizam aprendizagem entre clínicas e discussão prática de casos. Qualquer suporte digital ou encontro precisa ser validado com Médica, privacidade e compliance antes do piloto.</p></article></div>';journeys.appendChild(sec);
  }
  const benchmark=$('#benchmark');
  if(benchmark&&!$('.v41-benchmark',benchmark)){
    const sec=document.createElement('section');sec.className='panel v41-benchmark';sec.innerHTML='<div class="eyebrow">BENCHMARK · RELATOS DE DUAS PRÁTICAS</div><h2>Preço, apresentação e parceria pesam de maneiras diferentes.</h2><p class="intro">As falas abaixo são percepções dos entrevistados sobre suas próprias contas, não ranking, comparação clínica ou pesquisa de preço vigente.</p><div class="v41-overview-grid"><article><small>FERTIBABY · LEONARDO</small><b>Merional, Pergoveris e suporte à gestão</b><p>Na entrevista, Merional aparece por custo e apresentação; Pergoveris, por facilidade de administração (11:36–12:47). Leonardo valoriza parceiros que apoiam formação, gestão e jornada, citando Merck e uma segunda empresa cujo nome a transcrição não permite confirmar (18:03–18:59). Isso orienta perguntas de conta, não prova da estratégia nacional de concorrentes.</p></article><article><small>CONSULTÓRIO · VAMBERTO</small><b>Escolha real difere da ideal</b><p>Ele relata usar Puregon e Fostimon pelo custo e preferir Puregon para incrementos menores de dose; fala positivamente de Pergoveris, mas considera seu preço impeditivo na própria prática (18:20–23:49). Reconhece a conveniência de Elonva, porém não o usa por sua experiência de resposta.</p></article><article><small>OPORTUNIDADE ORGANON</small><b>Diagnosticar antes de responder</b><p>Separar objeção de resposta clínica, orçamento da paciente, facilidade operacional e valor de parceria. Ciência aprovada, custo documentado e aprendizagem entre pares podem ser testados com métricas por conta. Nenhum desses relatos autoriza alegação de equivalência ou superioridade.</p></article></div>';benchmark.appendChild(sec);
  }

  // Replace only references to the interview universe, avoiding unrelated numeric data.
  const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
  while(walker.nextNode()){
    const n=walker.currentNode;
    if(n.parentElement?.closest('script,style,.v41-client,.v41-planning,.v41-overview,.v41-csd'))continue;
    if(/13 entrevistas|13 interviews|duas lideranças cliente-clínica|duas vozes cliente-clínica/i.test(n.nodeValue)) n.nodeValue=n.nodeValue.replace(/13 entrevistas/gi,'15 entrevistas').replace(/13 interviews/gi,'15 interviews').replace(/duas lideranças cliente-clínica/gi,'quatro vozes clientes').replace(/duas vozes cliente-clínica/gi,'quatro vozes clientes');
  }
  const style=document.createElement('style');style.textContent=`
    .v41-client{margin-top:16px;border-color:#b7d4ce}.v41-client summary{cursor:pointer}.v41-profile{background:#eff7f4;border:1px solid #d3e9e1;border-radius:10px;padding:18px;margin:14px 0}.v41-profile b{color:#075f5b;font-size:15px}.v41-profile p{margin:6px 0 10px;line-height:1.55;color:#315761}.v41-profile a{font-size:13px;color:#006f67;font-weight:800}.v41-insights{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:14px 0}.v41-insights article,.v41-overview-grid article{border:1px solid #d8e7e3;background:#fff;border-radius:11px;padding:19px}.v41-insights small,.v41-overview-grid small,.v41-planning small{display:block;color:#067d74;letter-spacing:.07em;font-size:11px;font-weight:900}.v41-insights h4{font-size:19px;color:#173b45;margin:10px 0}.v41-insights p,.v41-overview-grid p,.v41-planning p{font-size:14px;line-height:1.55;color:#415f67}.v41-insights b{display:block;color:#05766e;font-size:12px;text-transform:uppercase}.v41-insights span{display:block;font-size:13px;color:#2d535c;line-height:1.5;margin-top:5px}.v41-bottom{background:#e6f2ef;padding:17px 20px;border-radius:10px;margin-bottom:14px}.v41-bottom b{color:#075e58}.v41-bottom p{margin:6px 0;line-height:1.55}.v41-overview-grid,.v41-planning{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}.v41-overview-grid b,.v41-planning b{display:block;color:#173b45;font-size:18px;margin:10px 0}.v41-planning{margin-top:16px}.v41-planning>div{padding:20px;border:1px solid #d8e7e3;background:#f4faf8;border-radius:10px}.v41-csd{margin-bottom:20px}@media(max-width:850px){.v41-insights,.v41-overview-grid,.v41-planning{grid-template-columns:1fr}}
  `;document.head.appendChild(style);
})();
