'use strict';
const practiceTopics = {};
function practiceTopic(subject, id, name, topics, extra) {
  const questions = bank[subject].filter(q => topics.includes(q.topic));
  for (const row of extra.trim().split('\n').filter(Boolean)) {
    const [prompt, answer, a, b, c, d, why] = row.split('|');
    questions.push({topic:name,prompt,options:[answer,a,b,c,d],why});
  }
  const key = subject + '/' + id;
  practiceTopics[key] = {subject, name, questions};
}
practiceTopic('pt','texto','Leitura, coesão e construção de sentidos',
  ['Interpretação','Gêneros textuais','Tipologia textual','Figuras de linguagem','Conectivos','Coesão','Significação','Variação linguística'],`
Em “O debate foi adiado porque faltou quórum”, que relação o conectivo expressa?|Causa.|Condição.|Concessão.|Finalidade.|Comparação.|A falta de quórum motivou o adiamento.
Em “A cidade acordou silenciosa”, qual figura atribui uma ação humana à cidade?|Personificação.|Hipérbole.|Eufemismo.|Paradoxo.|Pleonasmo.|Atribui-se à cidade o ato humano de acordar.
`);
practiceTopic('pt','palavras','Ortografia, acentuação e classes de palavras',
  ['Ortografia','Acentuação','Classes de palavras','Funções de que e se','Formação de palavras'],`
Qual palavra é proparoxítona?|Lâmpada.|Café.|Papel.|Também.|Portão.|A sílaba tônica de lâmpada é a antepenúltima.
Em “Os atletas chegaram cedo”, qual é a classe de “cedo”?|Advérbio.|Adjetivo.|Pronome.|Conjunção.|Preposição.|Cedo modifica o verbo e indica tempo.
Qual verbo completa “Eles ___ dois ingressos” na 3ª pessoa do plural do presente?|Têm.|Tem.|Têem.|Tém.|Teem.|O circunflexo diferencia têm, plural, de tem, singular.
Qual palavra é formada por derivação prefixal de “fazer”?|Refazer.|Fazedor.|Fazenda.|Feito.|Fazimento.|O prefixo re- acrescenta a ideia de repetição.
Em “Desejo que todos venham”, qual é a função de “que”?|Conjunção integrante.|Pronome relativo.|Preposição.|Advérbio interrogativo.|Numeral.|Que introduz a oração que funciona como complemento de desejo.
Em qual alternativa todas as palavras estão grafadas corretamente?|Exceção, excesso, ascensão.|Excessão, excesso, ascensão.|Exceção, exesso, ascensão.|Exceção, excesso, ascenção.|Esceção, excesso, ascensão.|As formas corretas são exceção, excesso e ascensão.
`);
practiceTopic('pt','sintaxe','Sintaxe, concordância e pontuação',
  ['Crase','Sintaxe','Pontuação','Concordância','Regência','Colocação pronominal'],`
Em qual frase a vírgula marca um vocativo?|Joana, entregue a chave.|Eu comprei pão, leite e frutas.|O dia, porém, estava frio.|Recife, capital pernambucana, é litorânea.|Quando cheguei, todos saíram.|Joana identifica a pessoa a quem se dirige o pedido.
Em qual frase a crase foi usada corretamente?|O técnico voltou à sala.|O técnico começou à trabalhar.|O técnico entregou a pasta à ela.|O técnico voltou à pé.|O técnico saiu à partir das dez.|Voltar a mais o artigo a de sala produz à.
`);
practiceTopic('hist','colonia','Colonização, açúcar e formação urbana',
  ['Colonização','Economia açucareira','Olinda e Recife','Quilombos'],`
Qual estrutura reunia instalações produtivas e espaços de moradia na economia açucareira colonial?|Engenho.|Feitoria industrial moderna.|Estação ferroviária.|Vila operária fabril.|Distrito bancário.|O engenho articulava o processamento do açúcar e a organização da propriedade.
O que o sistema de capitanias hereditárias delegava a particulares?|A administração e a colonização de parcelas do território.|O governo de Portugal inteiro.|A eleição do governador-geral pela população.|A divisão igualitária da terra entre trabalhadores.|A extinção da autoridade da Coroa.|A Coroa entregava atribuições a donatários e mantinha sua soberania.
Como a agricultura de exportação e os portos se relacionavam no Pernambuco colonial?|Os portos escoavam a produção para outros mercados.|Os portos impediam a circulação de açúcar.|O açúcar era produzido apenas nas embarcações.|A exportação dispensava transporte.|A agricultura dependia exclusivamente de estradas ferroviárias.|A infraestrutura portuária ligava a produção regional aos mercados externos.
O que a existência de quilombos evidencia sobre a escravidão colonial?|A organização de formas de resistência.|A aceitação geral do cativeiro.|A extinção da exploração colonial.|A igualdade jurídica entre todos os trabalhadores.|A ausência de conflitos sociais.|A formação de comunidades autônomas foi uma forma de resistência à escravidão.
`);
practiceTopic('hist','conflitos','Domínio holandês e movimentos pernambucanos',
  ['Presença holandesa','Insurreição Pernambucana','Guerra dos Mascates','Revolução de 1817','Confederação do Equador'],`
O que ocorreu primeiro?|A ocupação holandesa de Pernambuco.|A Guerra dos Mascates.|A Revolução de 1817.|A Confederação do Equador.|A Revolução Praieira.|A ocupação começou em 1630 e antecedeu todos os demais episódios.
Qual episódio de 1824 expressou oposição à centralização política no Primeiro Reinado?|Confederação do Equador.|Guerra dos Mascates.|Insurreição Pernambucana.|Revolução Praieira.|Guerra dos Cabanos.|A Confederação do Equador reagiu à orientação centralizadora do governo imperial.
`);
practiceTopic('hist','imperio','Pernambuco imperial, republicano e cultura popular',
  ['Guerra dos Cabanos','Revolução Praieira','Pernambuco republicano','Cultura popular','Cultura afro-brasileira'],`
Em que fase da história brasileira começou a Revolução Praieira?|Segundo Reinado.|Primeiro Reinado.|República Velha.|Estado Novo.|Período joanino.|O movimento teve início em 1848, sob o governo de D. Pedro II.
Por que o patrimônio cultural imaterial inclui expressões carnavalescas?|Porque abrange práticas e saberes transmitidos socialmente.|Porque só reconhece construções tombadas.|Porque exige registro escrito desde a origem.|Porque exclui música e dança.|Porque classifica exclusivamente objetos de museu.|Ritos, músicas e danças também integram o patrimônio imaterial.
Que aspecto aproxima frevo, maracatu e outras expressões culturais urbanas?|A transmissão coletiva de repertórios por grupos e praticantes.|A exigência de origem idêntica.|A ausência de instrumentos.|A prática exclusiva em palácios.|A dependência de uma única escola oficial.|Grupos e comunidades mantêm e renovam tradições culturais.
Em uma linha do tempo, onde deve aparecer a Guerra dos Cabanos?|No período regencial.|No governo de Maurício de Nassau.|Na República Velha.|Durante o Estado Novo.|Durante o período joanino.|O movimento iniciou-se em 1832, após a abdicação de D. Pedro I.
`);
practiceTopic('info','redes','Internet, navegadores e segurança digital',
  ['Internet e intranet','Navegadores','Computação em nuvem','Segurança digital'],`
Você recebe um link para redefinir a senha que não solicitou. Qual medida é mais segura?|Abrir o serviço pelo endereço conhecido e verificar a conta.|Clicar no link e informar a senha.|Encaminhar a mensagem com suas credenciais.|Desativar a autenticação em duas etapas.|Publicar o link para obter ajuda.|Acesse o canal oficial sem depender de links inesperados.
Qual recurso limita a utilidade de uma senha roubada?|Autenticação em dois fatores.|Modo de tela cheia.|Limpeza de favoritos.|Aumentar o brilho.|Organizar janelas.|O segundo fator exige outra prova de identidade além da senha.
`);
practiceTopic('info','sistema','Hardware, Windows, arquivos e backups',
  ['Backup','Hardware','Arquivos e pastas','Windows 11'],`
Por que manter uma cópia de backup desconectada quando está fora de uso?|Para reduzir a exposição da cópia a falhas ou incidentes no dispositivo principal.|Para aumentar a memória RAM.|Para acelerar a digitação.|Para duplicar a resolução do monitor.|Para renomear arquivos automaticamente.|Uma cópia isolada pode permanecer disponível quando o equipamento principal falha.
Quando um arquivo tem extensão .png, qual tipo ela normalmente indica?|Imagem.|Áudio compactado.|Planilha.|Aplicativo executável.|Texto puro.|PNG é um formato de arquivo de imagem.
Qual componente mantém temporariamente dados usados por programas em execução?|Memória RAM.|Monitor.|Teclado.|Caixa de som.|Gabinete.|A RAM armazena dados de trabalho enquanto o computador está ligado.
Qual medida ajuda a verificar a utilidade de um backup?|Testar a restauração de arquivos.|Contar os ícones da área de trabalho.|Alterar a imagem de fundo.|Mover a barra de tarefas.|Desativar a impressão.|A restauração confirma que os dados podem ser recuperados.
`);
practiceTopic('info','escritorio','Editores, planilhas e apresentações',
  ['Editores de texto','Planilhas','Apresentações','Exportação'],`
Qual referência fixa coluna e linha ao copiar uma fórmula de planilha?|$B$4.|B4.|B$4.|$B4.|B:4.|Cada cifrão fixa o elemento que aparece depois dele.
Qual recurso ajuda a exibir apenas linhas que atendam a um critério na planilha?|Filtro.|Zoom.|Quebra de página.|Cabeçalho.|Mesclar e centralizar.|O filtro altera a exibição das linhas conforme os critérios.
Qual recurso ajuda a manter o estilo dos títulos em vários slides?|Layout ou tema compartilhado.|Apagar todos os títulos.|Usar uma senha diferente por slide.|Ordenar arquivos por tamanho.|Converter os slides em áudio.|Layouts e temas permitem repetir padrões de formatação.
Em um documento longo, o que ajuda a gerar um sumário automático?|Aplicar estilos hierárquicos aos títulos.|Colorir cada página manualmente.|Aumentar apenas a margem.|Inserir todos os títulos como imagens.|Separar palavras com espaços extras.|Os estilos de título fornecem os níveis usados pelo sumário.
`);
practiceTopic('const','direitos','Princípios, direitos individuais e remédios constitucionais',
  ['Princípios fundamentais','Direitos individuais','Remédios constitucionais'],`
Qual instrumento constitucional protege a liberdade de locomoção ameaçada por abuso de poder?|Habeas corpus.|Habeas data.|Ação popular.|Mandado de injunção.|Ação civil pública.|O habeas corpus tutela a liberdade de locomoção.
`);
practiceTopic('const','estado','Organização do Estado, cidadania e administração pública',
  ['Direitos sociais','Nacionalidade','Direitos políticos','Organização do Estado','Competências','Administração Pública'],`
Qual entidade federativa possui a competência de legislar sobre assuntos de interesse local?|Município.|União, com exclusividade.|Estado, com exclusividade.|Região metropolitana como ente autônomo.|Território federal como ente autônomo.|A Constituição atribui essa competência aos municípios.
Quem chefia o Poder Executivo municipal?|Prefeito.|Vereador.|Presidente da Câmara dos Deputados.|Governador.|Ministro de Estado.|O prefeito exerce a chefia do Executivo no município.
Qual princípio exige atuação administrativa sem favorecimento pessoal?|Impessoalidade.|Informalidade.|Privacidade.|Anterioridade anual.|Livre iniciativa.|A impessoalidade veda direcionar a atuação pública para beneficiar interesses pessoais.
Qual alternativa contém um direito social expresso no art. 6º da Constituição?|Educação.|Extradição.|Lucro empresarial.|Inamovibilidade judicial.|Imunidade tributária recíproca.|A educação está expressamente prevista entre os direitos sociais.
`);
practiceTopic('const','poderes','Poderes, agentes estatais e segurança pública',
  ['Servidores públicos','Militares estaduais','Segurança pública','Poder Legislativo','Poder Executivo','Poder Judiciário','Funções essenciais à Justiça','Defesa do Estado','Jurisprudência constitucional'],`
Quais casas compõem o Congresso Nacional?|Câmara dos Deputados e Senado Federal.|STF e STJ.|Senado Federal e TCU.|Câmara dos Deputados e assembleias legislativas.|Câmara Legislativa do DF e Senado Federal.|O Legislativo federal é bicameral.
Qual função é atribuída às polícias militares pela Constituição?|Polícia ostensiva e preservação da ordem pública.|Expedir leis estaduais.|Julgar crimes na Justiça comum.|Exercer com exclusividade a polícia judiciária da União.|Fiscalizar contas do Legislativo federal.|A atribuição consta do art. 144, § 5º, da Constituição.
Qual instituição tem como função institucional promover privativamente a ação penal pública, na forma da lei?|Ministério Público.|Defensoria Pública.|Advocacia-Geral da União.|Tribunal de Contas da União.|Câmara Municipal.|A atribuição está no art. 129, I, da Constituição.
Qual tribunal guarda precipuamente a Constituição Federal?|Supremo Tribunal Federal.|Superior Tribunal de Justiça.|Tribunal Superior do Trabalho.|Tribunal Superior Eleitoral.|Superior Tribunal Militar.|O art. 102 atribui ao STF a guarda da Constituição.
O veto a um projeto de lei federal é exercido inicialmente por qual autoridade?|Presidente da República.|Presidente do STF.|Procurador-Geral da República.|Presidente do TCU.|Governador de qualquer estado.|Na esfera federal, cabe ao Presidente sancionar ou vetar o projeto.
`);
practiceTopic('dh','fundamentos','Fundamentos e sistemas de direitos humanos',
  ['Teoria dos Direitos Humanos','Dimensões de direitos','Tratados de direitos humanos','Declaração Universal','Convenção Americana'],`
Qual documento foi proclamado pela Assembleia Geral da ONU em 1948?|Declaração Universal dos Direitos Humanos.|Convenção Americana sobre Direitos Humanos.|Constituição brasileira de 1988.|Estatuto de Roma.|Carta Democrática Interamericana.|A Declaração Universal foi proclamada em 10 de dezembro de 1948.
`);
practiceTopic('dh','protecao','Proteção de crianças, mulheres e outros grupos',
  ['ECA','Maria da Penha','Crimes de preconceito','Estatuto da Pessoa Idosa','Estatuto da Juventude'],`
Segundo o ECA, qual idade marca o início da adolescência?|Doze anos completos.|Dez anos completos.|Onze anos completos.|Quatorze anos completos.|Dezesseis anos completos.|A adolescência começa aos doze anos completos, conforme o art. 2º.
Usar ameaças para controlar as decisões de uma mulher em contexto doméstico pode configurar qual forma de violência prevista na Lei Maria da Penha?|Psicológica.|Somente física.|Somente patrimonial.|Apenas administrativa.|Exclusivamente eleitoral.|A ameaça usada para controlar ações ou decisões pode caracterizar violência psicológica.
`);
practiceTopic('dh','leis','Legislação penal especial e estatuto militar',
  ['Abuso de autoridade','Tortura','Crimes ambientais','Crimes hediondos','Lei de Drogas','Estatuto dos militares de Pernambuco'],`
Onde se consulta o rol legal de crimes hediondos?|Na Lei nº 8.072/1990.|No Estatuto da Juventude.|No Código de Trânsito Brasileiro.|Na Lei de Acesso à Informação.|No Estatuto da Pessoa Idosa.|A Lei nº 8.072/1990 lista os crimes hediondos.
Qual lei institui o Sistema Nacional de Políticas Públicas sobre Drogas?|Lei nº 11.343/2006.|Lei nº 13.869/2019.|Lei nº 9.605/1998.|Lei nº 8.072/1990.|Lei nº 9.455/1997.|A Lei nº 11.343/2006 institui o SISNAD.
Qual lei trata especificamente dos crimes de tortura?|Lei nº 9.455/1997.|Lei nº 9.605/1998.|Lei nº 11.343/2006.|Lei nº 8.069/1990.|Lei nº 12.852/2013.|A Lei nº 9.455/1997 define os crimes de tortura.
Qual lei dispõe sobre crimes de abuso de autoridade?|Lei nº 13.869/2019.|Lei nº 9.605/1998.|Lei nº 11.343/2006.|Lei nº 8.072/1990.|Lei nº 9.455/1997.|A Lei nº 13.869/2019 dispõe sobre os crimes de abuso de autoridade.
Qual lei prevê sanções penais e administrativas por condutas lesivas ao meio ambiente?|Lei nº 9.605/1998.|Lei nº 9.455/1997.|Lei nº 8.072/1990.|Lei nº 11.340/2006.|Lei nº 12.852/2013.|A Lei nº 9.605/1998 disciplina essas sanções.
Em qual diploma estadual se encontra o Estatuto dos Policiais Militares de Pernambuco?|Lei estadual nº 6.783/1974.|Lei federal nº 8.069/1990.|Lei federal nº 11.343/2006.|Lei federal nº 9.605/1998.|Lei federal nº 13.869/2019.|A Lei estadual nº 6.783/1974 dispõe sobre o estatuto.
É suficiente a simples divergência na interpretação da lei ou na avaliação de fatos e provas para configurar abuso de autoridade?|Não, a lei afasta essa caracterização pela mera divergência.|Sim, em qualquer divergência interpretativa.|Sim, sempre que houver recurso.|Sim, sempre que a divergência se referir a fatos.|Sim, sempre que houver absolvição.|O art. 1º, § 2º, da Lei nº 13.869/2019 exclui a mera divergência como fundamento suficiente.
`);
practiceTopic('log','proposicoes','Proposições, conectivos e argumentação',
  ['Proposições','Conectivos','Equivalências','Quantificadores','Argumentação','Falácias'],'');
practiceTopic('log','conjuntos','Diagramas, conjuntos e probabilidade',
  ['Diagramas lógicos','Probabilidade'],`
Uma urna tem 4 bolas verdes e 6 amarelas. Qual a probabilidade de tirar uma amarela?|3/5.|2/5.|1/10.|1/4.|3/10.|Seis dos dez resultados equiprováveis são amarelos.
Num grupo, 13 pessoas treinam corrida, 9 treinam natação e 5 treinam ambas. Quantas treinam pelo menos uma delas?|17.|22.|27.|18.|14.|Some 13 e 9 e desconte as 5 pessoas contadas duas vezes.
Lançam-se dois dados honestos. Qual a chance de ambos mostrarem 6?|1/36.|1/6.|1/12.|1/18.|1/3.|Os lançamentos são independentes. Multiplique 1/6 por 1/6.
De 26 alunos, 18 usam apostila. Quantos não usam?|8.|6.|12.|16.|44.|O complemento tem 26 menos 18 elementos.
Um evento tem 35% de chance de ocorrer. Qual a chance de ele não ocorrer?|65%.|35%.|55%.|75%.|100%.|Probabilidades complementares somam 100%.
Em um dado honesto, qual a chance de sair um número maior que 4?|1/3.|1/2.|1/6.|2/3.|5/6.|Apenas 5 e 6 servem, ou seja, dois resultados em seis.
`);
practiceTopic('log','contagem','Contagem, arranjos e combinações',
  ['Contagem','Permutações','Princípio multiplicativo','Arranjos','Combinações'],`
Quantas duplas diferentes podem ser escolhidas entre 6 pessoas?|15.|12.|20.|30.|36.|Há 6 × 5 escolhas ordenadas e cada dupla aparece duas vezes.
Uma rota tem 3 opções para o primeiro trecho e 5 para o segundo. De quantas maneiras é possível montar a rota?|15.|8.|10.|12.|25.|Cada opção do primeiro trecho pode ser combinada com 5 opções do segundo.
Quantas filas diferentes podem ser formadas com quatro pessoas distintas?|24.|12.|16.|18.|32.|As posições têm 4, 3, 2 e 1 opções sucessivas.
Entre 7 finalistas, de quantas maneiras se podem escolher 1º e 2º lugares?|42.|21.|14.|35.|49.|Há sete escolhas para a primeira posição e seis para a segunda.
`);
