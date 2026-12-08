export type Tone = 'short' | 'long'

export type DiagnosticOption = {
  text: string
  correct: boolean
  feedback: string
}

export type Scenario = {
  id: string
  place: string
  symptom: string
  pattern: Tone[]
  answer: string
  explanation: string
  action: string
  options: DiagnosticOption[]
}

export type ReferenceRow = {
  code: string
  meaning: string
  cause: string
  action: string
}

export const SCENARIOS: Scenario[] = [
  {
    id: 'post-ok',
    place: 'PC da bancada 1 · recém-montado',
    symptom: 'O computador liga, a ventoinha gira e um único bipe curto é emitido.',
    pattern: ['short'],
    answer: 'POST concluído com sucesso: o hardware básico passou nos testes.',
    explanation:
      'Um bipe curto é o sinal clássico de POST bem-sucedido nas BIOS do tipo Award e AMI. Isso significa que o processador, a memória e o vídeo foram testados e o computador está pronto para procurar um sistema operacional.',
    action:
      'Nenhum reparo é necessário. Confira se a tela da BIOS aparece e siga para a instalação ou o carregamento do sistema operacional.',
    options: [
      {
        text: 'POST concluído com sucesso: o hardware básico passou nos testes.',
        correct: true,
        feedback:
          'Isso mesmo: um único bipe curto é o "OK" do POST. O computador terminou a autoteste e vai carregar o sistema.',
      },
      {
        text: 'Falha na memória RAM.',
        correct: false,
        feedback:
          'Falhas de RAM costumam gerar vários bipes (por exemplo 3 curtos ou 1 longo + 3 curtos), e não um único bipe curto.',
      },
      {
        text: 'Placa de vídeo com defeito.',
        correct: false,
        feedback:
          'Problemas de vídeo normalmente produzem 1 bipe longo + 2 curtos. Um único bipe curto indica que a saída de vídeo foi reconhecida.',
      },
      {
        text: 'Bateria da CMOS descarregada.',
        correct: false,
        feedback:
          'Bateria fraca costuma gerar 2 bipes curtos ou uma mensagem de data/hora errada na tela, não um bipe único.',
      },
    ],
  },
  {
    id: 'video',
    place: 'PC da recepção · liga, mas o monitor fica preto',
    symptom: 'O gabinete liga e emite 1 bipe longo seguido de 2 bipes curtos. O monitor não mostra imagem.',
    pattern: ['long', 'short', 'short'],
    answer: 'Falha na placa de vídeo (ou no cabo/monitor).',
    explanation:
      'O código 1 longo + 2 curtos é o erro clássico de vídeo. A BIOS terminou os primeiros testes, mas não conseguiu inicializar a saída de imagem — pode ser a placa de vídeo, o cabo ou o monitor.',
    action:
      'Desligue o PC, reencaixe a placa de vídeo no slot PCIe e confira o cabo (HDMI ou DisplayPort) e a fonte do monitor. Se possível, teste outra placa ou a saída de vídeo da própria placa-mãe.',
    options: [
      {
        text: 'Falha na placa de vídeo (ou no cabo/monitor).',
        correct: true,
        feedback:
          'Exato: 1 longo + 2 curtos aponta para o subsistema de vídeo. Comece pelo mais barato: cabo e monitor, depois a placa.',
      },
      {
        text: 'POST normal, sem nenhum problema.',
        correct: false,
        feedback:
          'O POST normal é um único bipe curto. Qualquer combinação com bipe longo já indica que algum teste falhou.',
      },
      {
        text: 'Falha na memória RAM.',
        correct: false,
        feedback:
          'Erro de RAM aparece como 1 longo + 3 curtos (ou 3 curtos). O segundo bipe curto aqui aponta para o vídeo.',
      },
      {
        text: 'Teclado não conectado.',
        correct: false,
        feedback:
          'Teclado ausente costuma gerar apenas uma mensagem na tela ("Keyboard error"), não uma sequência de bipes longos.',
      },
    ],
  },
  {
    id: 'ram',
    place: 'PC do laboratório 2 · não inicia depois da limpeza',
    symptom: 'Após a limpeza interna, o PC liga e emite 1 bipe longo seguido de 3 bipes curtos.',
    pattern: ['long', 'short', 'short', 'short'],
    answer: 'Falha na memória RAM.',
    explanation:
      'O código 1 longo + 3 curtos é o erro de memória mais comum. A BIOS não conseguiu testar a RAM: pode ser um pente mal encaixado depois da limpeza, sujeira nos contatos ou um módulo com defeito.',
    action:
      'Desligue e tire o cabo de força. Reencaixe os pentes até ouvir o clique das travas, limpe os contatos dourados com uma borracha macia e teste um pente por vez em slots diferentes.',
    options: [
      {
        text: 'Falha na memória RAM.',
        correct: true,
        feedback:
          'Isso! 1 longo + 3 curtos é o padrão de erro de memória. Reencaixar e testar um pente por vez resolve a maioria dos casos.',
      },
      {
        text: 'Falha na placa de vídeo.',
        correct: false,
        feedback:
          'Erro de vídeo usa 2 curtos no final (1 longo + 2 curtos). O terceiro bipe curto muda o diagnóstico para memória.',
      },
      {
        text: 'POST concluído com sucesso.',
        correct: false,
        feedback:
          'Sucesso é um bipe curto só. Bipes longos indicam que o autoteste parou em algum componente.',
      },
      {
        text: 'Bateria da CMOS descarregada.',
        correct: false,
        feedback:
          'A bateria da CMOS gera 2 bipes curtos e perda de data/hora. Não é o caso de uma sequência longa com três curtos.',
      },
    ],
  },
  {
    id: 'power',
    place: 'PC do setor administrativo · bipes sem parar',
    symptom: 'O PC liga e emite bipes curtos repetidos, sem pausa, até ser desligado.',
    pattern: ['short', 'short', 'short', 'short', 'short', 'short', 'short', 'short'],
    answer: 'Falha de memória ou de alimentação (RAM/energia).',
    explanation:
      'Bipes curtos contínuos indicam que a placa-mãe não consegue concluir o teste básico. As causas mais comuns são um pente de memória com problema ou uma fonte que não entrega tensões estáveis.',
    action:
      'Teste outro pente de memória e confira o conector de 24 pinos e o de 4/8 pinos da CPU. Se possível, troque a fonte por uma de teste antes de condenar a placa-mãe.',
    options: [
      {
        text: 'Falha de memória ou de alimentação (RAM/energia).',
        correct: true,
        feedback:
          'Correto: bipes contínuos normalmente apontam para RAM ou fonte. Teste os dois antes de trocar a placa-mãe.',
      },
      {
        text: 'POST concluído com sucesso.',
        correct: false,
        feedback:
          'Sucesso é um bipe curto único. Vários bipes seguidos significam que o POST travou em um teste.',
      },
      {
        text: 'Falha na placa de vídeo.',
        correct: false,
        feedback:
          'Erro de vídeo tem um padrão definido (1 longo + 2 curtos), não uma sequência contínua de curtos.',
      },
      {
        text: 'Teclado não conectado.',
        correct: false,
        feedback:
          'Teclado ausente não provoca bipes contínuos: normalmente aparece só um aviso na tela.',
      },
    ],
  },
  {
    id: 'cmos',
    place: 'PC da secretaria · perde a data toda semana',
    symptom: 'Toda vez que liga, o PC emite 2 bipes curtos e mostra data e hora erradas na BIOS.',
    pattern: ['short', 'short'],
    answer: 'Falha na bateria da CMOS (configurações da BIOS).',
    explanation:
      'Dois bipes curtos costumam indicar erro de CMOS/RTC: a bateria CR2032 pode estar descarregada, e o computador perde data, hora e configurações a cada desligamento.',
    action:
      'Troque a bateria CR2032 da placa-mãe (com o PC desligado da tomada), depois entre na BIOS e ajuste data, hora e ordem de boot.',
    options: [
      {
        text: 'Falha na bateria da CMOS (configurações da BIOS).',
        correct: true,
        feedback:
          'Isso mesmo: 2 curtos + data errada é a assinatura da bateria CR2032 fraca. Troque e reconfigre a BIOS.',
      },
      {
        text: 'Falha na memória RAM.',
        correct: false,
        feedback:
          'Erro de RAM aparece com 3 curtos ou 1 longo + 3 curtos. Dois curtos apontam para a CMOS.',
      },
      {
        text: 'Falha na placa de vídeo.',
        correct: false,
        feedback:
          'Problema de vídeo gera 1 longo + 2 curtos, e não dois bipes curtos.',
      },
      {
        text: 'POST concluído com sucesso.',
        correct: false,
        feedback:
          'Um POST normal é um único bipe curto. Dois bipes já indicam erro de CMOS/RTC.',
      },
    ],
  },
]

export const REFERENCE: ReferenceRow[] = [
  {
    code: '1 bipe curto',
    meaning: 'POST concluído com sucesso',
    cause: 'Nenhuma falha encontrada',
    action: 'Seguir para a BIOS ou para o sistema operacional',
  },
  {
    code: '1 longo + 2 curtos',
    meaning: 'Erro de vídeo',
    cause: 'Placa de vídeo, cabo ou monitor',
    action: 'Reencaixar a GPU e testar cabo e monitor',
  },
  {
    code: '1 longo + 3 curtos',
    meaning: 'Erro de memória',
    cause: 'Pente mal encaixado, sujo ou com defeito',
    action: 'Reencaixar, limpar contatos e testar um pente por vez',
  },
  {
    code: 'Bipes curtos contínuos',
    meaning: 'Falha grave de memória ou alimentação',
    cause: 'RAM com defeito ou fonte instável',
    action: 'Testar outra memória e outra fonte',
  },
  {
    code: '2 bipes curtos',
    meaning: 'Erro de CMOS/RTC',
    cause: 'Bateria CR2032 descarregada',
    action: 'Trocar a bateria e reconfigurar data e hora',
  },
]

export function describePattern(pattern: Tone[]): string {
  if (pattern.length === 0) return 'Nenhum bipe'
  const longs = pattern.filter((tone) => tone === 'long').length
  const shorts = pattern.length - longs
  const parts: string[] = []
  if (longs > 0) parts.push(`${longs} ${longs === 1 ? 'longo' : 'longos'}`)
  if (shorts > 0) parts.push(`${shorts} ${shorts === 1 ? 'curto' : 'curtos'}`)
  return parts.join(' + ')
}
