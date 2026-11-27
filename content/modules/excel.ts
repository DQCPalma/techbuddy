import type { ModuleContent } from '../types';

export const excel: ModuleContent = {
  slug: 'excel',
  title: 'Microsoft Excel',
  description: 'Trabalha com folhas de cálculo: cria tabelas, usa fórmulas simples e organiza dados.',
  logo: 'excel',
  color: '#217346',
  lessons: [
    {
      slug: 'folha-calculo',
      title: 'A Folha de Cálculo',
      description: 'Conhece a interface do Excel e as suas células.',
      estimatedTime: 8,
      sections: [
        {
          type: 'text',
          content: 'O Microsoft Excel é uma aplicação para trabalhar com números e dados organizados em tabelas. É muito útil para listas, orçamentos e cálculos simples.',
        },
        {
          type: 'text',
          content: 'A folha de cálculo é feita de **células** — pequenas caixas organizadas em **colunas** (letras: A, B, C...) e **linhas** (números: 1, 2, 3...). Cada célula tem um endereço, como A1, B3, etc.',
        },
        {
          type: 'tip',
          content: 'Pensa no Excel como uma tabela muito grande. Cada célula é como um quadradinho onde escreves um número, texto ou fórmula.',
        },
      ],
      quiz: [
        {
          question: 'O que é uma célula no Excel?',
          options: [
            'Um tipo de fórmula',
            'Uma caixa onde escreves dados, identificada por coluna e linha',
            'Um botão da barra de ferramentas',
            'Um tipo de documento',
          ],
          correctIndex: 1,
          explanation: 'Cada célula é uma caixa na interseção de uma coluna (letra) e uma linha (número), como A1.',
        },
        {
          question: 'Qual é o endereço da célula na coluna B, linha 3?',
          options: ['3B', 'B3', 'B-3', 'Célula 3'],
          correctIndex: 1,
          explanation: 'O endereço é a letra da coluna seguida do número da linha: B3.',
        },
      ],
    },
    {
      slug: 'formulas-simples',
      title: 'Fórmulas Simples',
      description: 'Aprende a fazer cálculos automáticos com fórmulas.',
      estimatedTime: 10,
      sections: [
        {
          type: 'text',
          content: 'O grande poder do Excel são as **fórmulas** — instruções que fazem cálculos automáticos. Todas as fórmulas começam com o sinal **=**.',
        },
        {
          type: 'text',
          content: '**=A1+B1** → Soma os valores de A1 e B1\n**=A1-B1** → Subtrai\n**=A1*B1** → Multiplica\n**=SOMA(A1:A10)** → Soma todas as células de A1 até A10',
        },
        {
          type: 'tip',
          content: 'A fórmula SOMA é a mais usada. Exemplo: =SOMA(A1:A5) soma tudo de A1 até A5.',
        },
      ],
      quiz: [
        {
          question: 'Com que símbolo começa uma fórmula no Excel?',
          options: ['+ (mais)', '= (igual)', '# (cardinal)', '@ (arroba)'],
          correctIndex: 1,
          explanation: 'Todas as fórmulas no Excel começam com o sinal = (igual).',
        },
        {
          question: 'O que faz a fórmula =SOMA(A1:A5)?',
          options: [
            'Apaga as células',
            'Soma os valores de A1 até A5',
            'Conta o número de células',
            'Ordena os valores',
          ],
          correctIndex: 1,
          explanation: 'A fórmula SOMA calcula a soma de todas as células no intervalo indicado.',
        },
      ],
    },
    {
      slug: 'tabelas',
      title: 'Criar Tabelas',
      description: 'Organiza dados em tabelas formatadas.',
      estimatedTime: 7,
      sections: [
        {
          type: 'text',
          content: 'As tabelas no Excel organizam os teus dados de forma visual e permitem filtrar e ordenar facilmente.',
        },
        {
          type: 'text',
          content: 'Para criar uma tabela: seleciona os dados → vai a **Inserir** → **Tabela**. O Excel formata automaticamente com cores alternadas.',
        },
        {
          type: 'tip',
          content: 'As tabelas têm filtros automáticos — clica nas setas do cabeçalho para ordenar ou filtrar os dados.',
        },
      ],
      quiz: [
        {
          question: 'Qual é a vantagem de usar tabelas no Excel?',
          options: [
            'Gastam menos memória',
            'Permitem filtrar e ordenar dados facilmente',
            'São obrigatórias',
            'Protegem o documento',
          ],
          correctIndex: 1,
          explanation: 'As tabelas formatadas permitem filtrar, ordenar e visualizar dados de forma mais organizada.',
        },
      ],
    },
  ],
};
