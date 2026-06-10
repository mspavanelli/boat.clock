import type { DayPhase, WorkMode } from './time';

const survivalMessages = [
  'A CLT ainda não venceu o espírito humano.',
  'Respira. Falta pouco para o sofá reconhecer seu talento.',
  'Você está indo bem. O café também está tentando.',
  'Hoje a produtividade veio com glitter emocional.',
  'Cada minuto vencido é uma micro férias conquistada.',
  'O expediente passa. A dignidade fica.',
];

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

export function getSurvivalMessage(): string {
  return randomFrom(survivalMessages);
}

export function getMessage(phase: DayPhase, mode: WorkMode, formattedTime?: string): string {
  if (phase === 'weekend') return randomFrom(weekendMessages);
  if (phase === 'after-work') return randomFrom(afterMessages);

  const workMode = mode === 'folga' ? 'home-office' : mode;
  const source = phase === 'working' ? workingMessages[workMode] : beforeMessages[workMode];

  return randomFrom(source).replace('{tempo}', formattedTime ?? 'um tantinho');
}

function randomFrom(messages: string[]): string {
  return messages[Math.floor(Math.random() * messages.length)];
}
