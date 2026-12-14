export type Card = { front: string; body: string; tag: string };

export const CARDS: Card[] = [
  { tag: "pra começar", front: "Motivo nº 1", body: "Você responde áudio de 4 minutos com \"kkkk\". E mesmo assim eu continuo mandando. Isso diz muito mais sobre mim do que sobre você, mas tá aqui na lista do mesmo jeito." },
  { tag: "fato", front: "Motivo nº 2", body: "Você fala \"5 minutinhos\" e some da call por 40. Volta como se nada tivesse acontecido. E eu continuo esperando no canal, sozinho, ouvindo o silêncio." },
  { tag: "sério agora", front: "Motivo nº 3", body: "Quando alguém fala alguma coisa que te incomoda, você não finge que tá tudo bem. Eu acho isso raro. E um pouco assustador. Mas mais raro." },
  { tag: "sem comentários", front: "Motivo nº 4", body: "Seu gosto musical. Não vou elaborar. Não é um elogio e também não é uma crítica. É só um motivo." },
  { tag: "observação", front: "Motivo nº 5", body: "Você ri primeiro da própria piada, antes de terminar de contar. A piada nunca é tão boa quanto a sua risada, e ninguém liga." },
  { tag: "pequena implicância", front: "Motivo nº 6", body: "\"Já volto\" na sua língua significa \"talvez amanhã\". Seu status verde também não significa nada. Eu já aprendi a traduzir. Fluente, inclusive." },
  { tag: "de verdade", front: "Motivo nº 7", body: "Você lembra de coisas que eu falei uma vez, de passagem, meses atrás. Eu fico fingindo que não reparei. Reparei." },
  { tag: "estatística", front: "Motivo nº 8", body: "Taxa de sucesso das suas indicações de série: uns 40%. Taxa de vezes que eu assisto mesmo assim: 100%. Faça as contas." },
  { tag: "confissão", front: "Motivo nº 9", body: "Às vezes eu conto alguma coisa pra você antes de contar pra qualquer outra pessoa. Não espalha. Literalmente o motivo nº 9 é você não espalhar." },
  { tag: "ciência", front: "Motivo nº 10", body: "Seu humor tem estações: manhã (perigoso), tarde (negociável), noite (melhor pessoa do mundo). Eu agendo minhas conversas de acordo." },
  { tag: "elogio disfarçado", front: "Motivo nº 11", body: "Você é teimosa. Tipo, muito. Mas quando decide que vai fazer uma coisa, ela acontece. Eu queria ter metade disso." },
  { tag: "relato", front: "Motivo nº 12", body: "Uma vez você me mandou \"tá tudo bem?\" num dia que eu não tinha falado nada pra ninguém. Não sei como você sabia. Ainda não sei." },
  { tag: "aviso", front: "Motivo nº 13", body: "Essa carta não tem motivo. Era só pra ver se você ia ler todas. Leu. Ótimo. Pode seguir." },
  { tag: "fato científico", front: "Motivo nº 14", body: "A gente se conheceu por causa de um servidor no Discord, e hoje você é uma das pessoas que eu mais converso no mundo. Tela no meio e tudo. Nunca fez diferença." },
  { tag: "sincero", front: "Motivo nº 15", body: "Você consegue ser a pessoa mais caótica do grupo e, ao mesmo tempo, a que todo mundo procura quando a coisa aperta. Não sei como funciona. Funciona." },
  { tag: "previsão", front: "Motivo nº 16", body: "Daqui a uns anos você vai estar fazendo alguma coisa muito grande e eu vou contar pra todo mundo que te conheci quando você ainda mudava de foto de perfil toda semana." },
  { tag: "o último", front: "Motivo nº 17", body: "Você tá fazendo 17 e eu tive que pensar em 17 coisas. Foi fácil demais. Isso é o motivo." },
];

export const BALLOON_LINES = [
  "pou!", "esse era o meu favorito", "violência gratuita", "ok, mais um", "você tá gostando disso, né",
  "eu demorei pra encher esses", "calma", "o Discord inteiro ouviu", "17 anos e estourando balão",
  "tá quase", "sem pena nenhuma", "isso é terapia?", "eu ouvi essa risada daqui",
];

export const DONT_CLICK = [
  "Não clica.",
  "Sério, não clica.",
  "Camila.",
  "Você é exatamente assim na vida real, sabia?",
  "Tá bom. Eu sabia que você ia clicar. Por isso eu deixei uma coisa aqui.",
];

export const CAKE_LINES = {
  idle: "17 velas. Pode apagar uma por uma ou ir direto no sopro, eu não julgo.",
  partial: (n: number) => `Faltam ${n}. Esse pulmão aí tá aguentando?`,
  done: "Pronto. Pedido feito. Não me conta qual foi, senão não vale — mas se envolver eu, pode contar.",
  relit: "Acendi de novo. Pedido extra liberado, só não abusa.",
};
