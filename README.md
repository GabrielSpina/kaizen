# Kaizen — Caminho da Faixa

PWA estático para iPhone, somente de leitura. A interface pública NÃO contém os registros pessoais. Os dados ficam em `GabrielSpina/kaizen-dados`, repositório privado.

## Acesso inicial

Gere um token fine-grained no GitHub, restrito exclusivamente ao repositório `kaizen-dados`, com permissão **Contents: Read**. Abra o app, toque em Conectar e informe o token. O navegador o salva localmente para reabrir o app. Toque em Sair para removê-lo. Não compartilhe o token no chat nem o publique em commits.

## Atualizações

Informe as conquistas na conversa. O assistente atualiza `progress.json` no repositório privado conforme AGENTS.md; o app relê os dados ao abrir, voltar à tela, ou a cada minuto enquanto aberto. A graduação recompensa constância, não perda de peso. Saúde acompanha todos os dias da missão: cada dia de academia confirmado, domingo de descanso programado já alcançado ou dia necessário de recuperação confirmado vale um dia, sem duplicações. O peso e as pesagens são apenas registros. O marcador de corrida considera a maior distância de uma única corrida contínua, sem pausas ou caminhada, confirmada com conforto; a meta é correr 5 km ininterruptamente, nunca acumulando trechos de corridas diferentes. Nenhum dado pessoal é enviado à interface pública.

## Evolução visual — regra permanente

A evolução funciona como um inventário de RPG: em cada grau ou promoção, o personagem ganha ou aprimora uma peça física substancial de roupa ou equipamento, preservando as conquistas anteriores (ou substituindo-as por versões avançadas). O rosto, a expressão, a pose e o enquadramento são mantidos tão próximos quanto possível para evidenciar a evolução do traje. Mudar apenas cor, posição, aura, brilho, zoom ou bordados não constitui evolução. A arte segue a sequência: faixa branca — luvas, arnês, colete e ombreiras; azul — proteção articulada e cintura em camadas; roxa — peças esculpidas, medalhão e manto; marrom — equipamento de veterano em bronze; preta — armadura cerimonial e emblema de mestre. A graduação automática seleciona `hero.png` no nível 0 e `art/rpg/hero-NN.jpg` nos demais níveis, de 1 a 24; revise cada retrato para verificar a continuidade e a evolução física dos equipamentos antes de publicar.

## Publicação

GitHub Pages — main, / (root). O manifesto permite adicionar o app à tela inicial pelo Safari.
