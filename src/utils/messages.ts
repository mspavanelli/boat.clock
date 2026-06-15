import type { DayPhase, WorkMode } from './time';

const workingMessages: Record<Exclude<WorkMode, 'folga'>, string[]> = {
  presencial: [
    'Modo sobrevivência presencial ativado.',
    'Faltam só {tempo} para a liberdade cantar.',
    'A cadeira do escritório não sabe com quem está lidando.',
  ],
  'home-office': [
    'Hoje o sofrimento é remoto, o que já é uma pequena vitória civilizatória.',
    'Faltam só {tempo} para a liberdade cantar de pantufa.',
    'A call acaba, a alma volta para o corpo.',
  ],
};

const beforeMessages: Record<Exclude<WorkMode, 'folga'>, string[]> = {
  presencial: [
    'Ainda dá tempo de aceitar o café como escudo emocional. O presencial começa em {tempo}.',
    'O deslocamento observa em silêncio. Expediente em {tempo}.',
  ],
  'home-office': [
    'O notebook ainda dorme. O home office começa em {tempo}.',
    'A pantufa está em aquecimento. Expediente em {tempo}.',
  ],
};

const afterMessages = [
  'A liberdade cantou. Pode fechar o notebook sem culpa.',
  'Expediente encerrado. O reino da vida pessoal foi restaurado.',
  'Nada de heroísmo agora. A liberdade está de plantão.',
];

const weekendMessages = [
  'Fim de semana detectado. Nenhum chefão selvagem apareceu.',
  'Liberdade plena em andamento. A agenda que lute na segunda.',
  'Hoje não tem expediente. Só existe você e a gloriosa ausência de reuniões.',
];

export function getMessage(
  phase: DayPhase,
  mode: WorkMode,
  formattedTime?: string,
  randomKey = Math.random(),
): string {
  if (phase === 'weekend') return pickFrom(weekendMessages, randomKey);
  if (phase === 'after-work') return pickFrom(afterMessages, randomKey);

  const workMode = mode === 'folga' ? 'home-office' : mode;
  const source = phase === 'working' ? workingMessages[workMode] : beforeMessages[workMode];

  return pickFrom(source, randomKey).replace('{tempo}', formattedTime ?? 'um tantinho');
}

function pickFrom(messages: string[], randomKey: number): string {
  const normalizedKey = Math.abs(randomKey % 1);
  return messages[Math.floor(normalizedKey * messages.length)];
}
