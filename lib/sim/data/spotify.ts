import type { SimScenario } from '../types';

// SPOTIFY — 10 cenários reais, do mais básico ao mais difícil.
export const spotify: SimScenario[] = [
  {
    id: 'sp-1', app: 'spotify', difficulty: 1,
    title: 'Ouvir uma música',
    goal: 'Põe uma música da Amália a tocar e depois faz uma pausa.',
    steps: [
      { instruction: 'Clica no botão de **tocar** da música *Fá-la nana*.', hint: 'O botão redondo com o triângulo (play), ao lado da música.', target: 'play:t1', action: 'click', success: 'A música começou a tocar!' },
      { instruction: 'Agora faz **Pausa** no leitor em baixo.', hint: 'O botão redondo branco no centro da barra de baixo.', target: 'btn:pause', action: 'click', success: 'Fizeste uma pausa. Já sabes pôr e parar música.' },
    ],
  },
  {
    id: 'sp-2', app: 'spotify', difficulty: 1,
    title: 'Procurar música',
    goal: 'Procura músicas da Amália Rodrigues.',
    steps: [
      { instruction: 'Clica em **Procurar** no menu da esquerda.', hint: 'O botão com a lupa, "Procurar".', target: 'nav:search', action: 'click', success: 'Estás na pesquisa.' },
      { instruction: 'Escreve na barra: **Amália**', hint: 'A barra onde diz "O que queres ouvir?".', target: 'search', action: 'type', expectText: 'amalia', success: 'A procurar pela Amália...' },
    ],
  },
  {
    id: 'sp-3', app: 'spotify', difficulty: 2,
    title: 'Procurar e tocar',
    goal: 'Procura a Amália e põe uma música dela a tocar.',
    steps: [
      { instruction: 'Clica em **Procurar**.', hint: 'O botão com a lupa no menu da esquerda.', target: 'nav:search', action: 'click', success: 'Estás na pesquisa.' },
      { instruction: 'Escreve: **Amália**', hint: 'A barra "O que queres ouvir?".', target: 'search', action: 'type', expectText: 'amalia', success: 'Apareceram resultados.' },
      { instruction: 'Clica em **tocar** na música *Fá-la nana*.', hint: 'O botão de play ao lado da música.', target: 'play:t1', action: 'click', success: 'A tocar!' },
    ],
  },
  {
    id: 'sp-4', app: 'spotify', difficulty: 2,
    title: 'Gostar de uma música',
    goal: 'Põe uma música a tocar e marca-a como favorita com o coração.',
    steps: [
      { instruction: 'Clica em **tocar** na música *Uma Casa Portuguesa*.', hint: 'O botão de play ao lado dessa música.', target: 'play:t2', action: 'click', success: 'A tocar!' },
      { instruction: 'Clica no **coração** dessa música para a marcares como favorita.', hint: 'O ícone de coração ao lado da música.', target: 'like:t2', action: 'click', success: 'Marcaste como favorita! Fica guardada para ti.' },
    ],
  },
  {
    id: 'sp-5', app: 'spotify', difficulty: 2,
    title: 'Criar uma playlist',
    goal: 'Cria uma lista de músicas chamada "Fados".',
    steps: [
      { instruction: 'Clica em **Criar playlist**.', hint: 'O botão com o sinal + no menu da esquerda.', target: 'btn:newplaylist', action: 'click', success: 'Abriu-se a caixa para dar um nome.' },
      { instruction: 'Escreve o nome: **Fados**', hint: 'A caixa de texto "Nome da playlist".', target: 'field:playlistname', action: 'type', expectText: 'fados', success: 'Nome escrito.' },
      { instruction: 'Clica em **Criar**.', hint: 'O botão verde "Criar".', target: 'btn:createplaylist', action: 'click', success: 'Criaste a tua playlist de Fados!' },
    ],
  },
  {
    id: 'sp-6', app: 'spotify', difficulty: 1,
    title: 'Pausar e retomar',
    goal: 'Aprende a parar e a voltar a pôr a música a tocar.',
    steps: [
      { instruction: 'Clica em **tocar** na música *Fá-la nana*.', hint: 'O botão de play ao lado da música.', target: 'play:t1', action: 'click', success: 'A tocar!' },
      { instruction: 'Faz **Pausa** no leitor em baixo.', hint: 'O botão branco no centro da barra de baixo.', target: 'btn:pause', action: 'click', success: 'Em pausa.' },
      { instruction: 'Volta a pôr a tocar com o botão **Tocar**.', hint: 'O mesmo botão branco no centro, agora com o triângulo.', target: 'btn:play', action: 'click', success: 'A tocar de novo! Já controlas a música.' },
    ],
  },
  {
    id: 'sp-7', app: 'spotify', difficulty: 2,
    title: 'Passar à música seguinte',
    goal: 'Põe música a tocar e salta para a próxima.',
    steps: [
      { instruction: 'Clica em **tocar** na música *Fá-la nana*.', hint: 'O botão de play ao lado da música.', target: 'play:t1', action: 'click', success: 'A tocar!' },
      { instruction: 'Clica em **Seguinte** para passar à próxima música.', hint: 'O botão com a seta para a direita, na barra de baixo.', target: 'btn:next', action: 'click', success: 'Passaste à música seguinte!' },
    ],
  },
  {
    id: 'sp-8', app: 'spotify', difficulty: 2,
    title: 'Voltar à música anterior',
    goal: 'Põe música a tocar e volta atrás.',
    steps: [
      { instruction: 'Clica em **tocar** na música *Uma Casa Portuguesa*.', hint: 'O botão de play ao lado da música.', target: 'play:t2', action: 'click', success: 'A tocar!' },
      { instruction: 'Clica em **Anterior** para voltar à música de trás.', hint: 'O botão com a seta para a esquerda, na barra de baixo.', target: 'btn:prev', action: 'click', success: 'Voltaste atrás!' },
    ],
  },
  {
    id: 'sp-9', app: 'spotify', difficulty: 3,
    title: 'Procurar, tocar e gostar',
    goal: 'Procura a Dulce Pontes, ouve uma música e marca-a como favorita.',
    steps: [
      { instruction: 'Clica em **Procurar**.', hint: 'O botão com a lupa no menu da esquerda.', target: 'nav:search', action: 'click', success: 'Estás na pesquisa.' },
      { instruction: 'Escreve: **Dulce**', hint: 'A barra "O que queres ouvir?".', target: 'search', action: 'type', expectText: 'dulce', success: 'Apareceram resultados.' },
      { instruction: 'Clica em **tocar** na música *Canto do Mar*.', hint: 'O botão de play ao lado da música da Dulce Pontes.', target: 'play:t3', action: 'click', success: 'A tocar!' },
      { instruction: 'Clica no **coração** para a marcares como favorita.', hint: 'O ícone de coração ao lado da música.', target: 'like:t3', action: 'click', success: 'Excelente! Procuraste, ouviste e guardaste.' },
    ],
  },
  {
    id: 'sp-10', app: 'spotify', difficulty: 3,
    title: 'Montar a tua coletânea',
    goal: 'Cria uma playlist e começa a enchê-la com uma música favorita.',
    steps: [
      { instruction: 'Clica em **Criar playlist**.', hint: 'O botão com o sinal + no menu da esquerda.', target: 'btn:newplaylist', action: 'click', success: 'Caixa de nome aberta.' },
      { instruction: 'Escreve: **As minhas favoritas**', hint: 'A caixa "Nome da playlist".', target: 'field:playlistname', action: 'type', expectText: 'favoritas', success: 'Nome escrito.' },
      { instruction: 'Clica em **Criar**.', hint: 'O botão verde "Criar".', target: 'btn:createplaylist', action: 'click', success: 'Playlist criada!' },
      { instruction: 'Agora põe a tocar a música *Lisboa Antiga*.', hint: 'O botão de play ao lado da música da Mariza.', target: 'play:t4', action: 'click', success: 'A tocar!' },
      { instruction: 'Marca essa música como favorita no **coração**.', hint: 'O coração ao lado da música.', target: 'like:t4', action: 'click', success: 'Fantástico! Já dominas o Spotify.' },
    ],
  },
];
