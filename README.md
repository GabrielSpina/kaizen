# Kaizen — Caminho da Faixa

PWA estático para iPhone, somente de leitura. A interface pública NÃO contém os registros pessoais. Os dados ficam em `GabrielSpina/kaizen-dados`, repositório privado.

## Acesso inicial

Gere um token fine-grained no GitHub, restrito exclusivamente ao repositório `kaizen-dados`, com permissão **Contents: Read**. Abra o app, toque em Conectar e informe o token. O navegador o salva localmente para reabrir o app. Toque em Sair para removê-lo. Não compartilhe o token no chat nem o publique em commits.

## Atualizações

Informe as conquistas na conversa. O assistente atualiza `progress.json` no repositório privado conforme AGENTS.md; o app relê os dados ao abrir, voltar à tela, ou a cada minuto enquanto aberto. A graduação recompensa constância, não perda de peso. Saúde acompanha todos os dias da missão: cada dia de academia confirmado, domingo de descanso programado já alcançado ou dia necessário de recuperação confirmado vale um dia, sem duplicações. O peso e as pesagens são apenas registros. O marcador de corrida considera a maior distância de uma única corrida contínua, sem pausas ou caminhada, confirmada com conforto; a meta é correr 5 km ininterruptamente, nunca acumulando trechos de corridas diferentes. Nenhum dado pessoal é enviado à interface pública.

## Evolução visual — regra permanente

Cada novo grau e mudança de faixa deve desbloquear uma ilustração diferente do mesmo personagem (postura, kimono e/ou bandagens), além de quaisquer efeitos visuais. A graduação automática seleciona o retrato pelo nível de 0 a 24: `hero.png` no nível 0 e `art/hero-NN.jpg` nos níveis seguintes. Ao adicionar ou substituir retratos, preserve a identidade do personagem e revise o enquadramento no iPhone. Efeitos de aura, zoom ou cor isolados não substituem uma nova ilustração.

## Publicação

GitHub Pages — main, / (root). O manifesto permite adicionar o app à tela inicial pelo Safari.
