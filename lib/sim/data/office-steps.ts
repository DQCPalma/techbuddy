import type { SimHelpLink, SimStep } from '../types';

export const WORD_HELP: SimHelpLink = {
  kind: 'article', label: 'Tarefas básicas no Word', url: 'https://support.microsoft.com/pt-pt/word/basic-tasks-in-word',
};

export const PRINT_HELP: SimHelpLink = {
  kind: 'article', label: 'Imprimir um documento no Word para Windows', url: 'https://support.microsoft.com/pt-pt/word/print-a-document-in-word',
};

export const FILE_STEP: SimStep = {
  instruction: 'Clica em **Ficheiro**, no canto superior esquerdo.',
  hint: 'É o primeiro separador, à esquerda de «Base».',
  target: 'menu:file', action: 'click', success: 'Menu Ficheiro aberto.',
};

export const PRINT_STEP: SimStep = {
  instruction: 'Clica em **Imprimir**, no menu da esquerda.',
  hint: 'A opção está dentro de «Ficheiro».',
  target: 'btn:print', action: 'click', success: 'Já podes ver as definições e a pré-visualização.',
};

export const CONFIRM_PRINT: SimStep = {
  instruction: 'Clica no botão **Imprimir**, ao lado de «Cópias».',
  hint: 'Procura o ícone da impressora na parte superior das opções.',
  target: 'btn:confirmprint', action: 'click', success: 'Terminaste a impressão de treino.',
};

export const SAVE_STEPS: SimStep[] = [
  FILE_STEP,
  { instruction: 'Clica em **Guardar Como**.', hint: 'Procura a opção na coluna da esquerda.', target: 'menu:file/save-as', action: 'click', success: 'Agora podes escolher onde guardar.' },
  { instruction: 'Clica em **Procurar**.', hint: 'É o botão com o ícone de uma pasta.', target: 'menu:file/browse', action: 'click', success: 'Abriu a caixa para escolher a pasta e o nome.' },
  { instruction: 'Em **Nome de ficheiro**, escreve **Exercício**.', hint: 'Usa a caixa ao fundo da área de ficheiros.', target: 'dialog:filename', action: 'type', expectText: 'exercicio', success: 'Já deste um nome ao ficheiro.' },
  { instruction: 'Clica em **Guardar**.', hint: 'O botão fica abaixo do nome do ficheiro.', target: 'dialog:save', action: 'click', success: 'Ficheiro guardado na simulação.' },
];
