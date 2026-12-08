import { useState } from 'react'
import { ArrowRight, Check, Cpu, Ear, Power, Repeat, Table, Trophy, Volume2, VolumeX, Wrench } from 'lucide-react'
import { ComputerRig } from './ComputerRig'
import { Layout } from './components/Layout'
import {
  Card,
  Feedback,
  GhostButton,
  Hint,
  PrimaryButton,
  Progress,
  RestartButton,
  ScorePill,
  SectionTitle,
} from './components/ui'
import { ovaConfig } from './ova.config'
import { REFERENCE, SCENARIOS, describePattern } from './scenarios'
import { useBeeper } from './useBeeper'

type Result = 'idle' | 'correct' | 'wrong'
type Notice = 'listen' | 'select' | null

const POINTS = 10

export default function App() {
  const beeper = useBeeper()
  const [index, setIndex] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [result, setResult] = useState<Result>('idle')
  const [wrongPicks, setWrongPicks] = useState<number[]>([])
  const [score, setScore] = useState(0)
  const [solved, setSolved] = useState<boolean[]>(() => SCENARIOS.map(() => false))
  const [listened, setListened] = useState(false)
  const [muted, setMuted] = useState(false)
  const [previousVolume, setPreviousVolume] = useState(0.7)
  const [notice, setNotice] = useState<Notice>(null)

  const scenario = SCENARIOS[index]
  const solvedCount = solved.filter(Boolean).length
  const allSolved = solvedCount === SCENARIOS.length
  const pointsAvailable = wrongPicks.length === 0 ? POINTS : 5

  const powerOn = () => {
    beeper.play(scenario.pattern)
    setListened(true)
    setNotice(null)
  }

  const choose = (optionIndex: number) => {
    if (result === 'correct') return
    setSelected(optionIndex)
    setResult('idle')
    setNotice(null)
  }

  const confirm = () => {
    if (result === 'correct') return
    if (!listened) {
      setNotice('listen')
      return
    }
    if (selected === null) {
      setNotice('select')
      return
    }
    const option = scenario.options[selected]
    if (option.correct) {
      setResult('correct')
      setScore((value) => value + pointsAvailable)
      setSolved((value) => value.map((item, i) => (i === index ? true : item)))
    } else {
      setResult('wrong')
      setWrongPicks((value) => (value.includes(selected) ? value : [...value, selected]))
    }
  }

  const goToScenario = (nextIndex: number) => {
    beeper.stop()
    setIndex(nextIndex)
    setSelected(null)
    setResult('idle')
    setWrongPicks([])
    setListened(false)
    setNotice(null)
  }

  const nextScenario = () => {
    const next = SCENARIOS.findIndex((_, i) => i > index && !solved[i])
    if (next >= 0) {
      goToScenario(next)
    } else {
      const firstUnsolved = solved.findIndex((item) => !item)
      goToScenario(firstUnsolved >= 0 ? firstUnsolved : 0)
    }
  }

  const restart = () => {
    beeper.stop()
    setIndex(0)
    setSelected(null)
    setResult('idle')
    setWrongPicks([])
    setScore(0)
    setSolved(SCENARIOS.map(() => false))
    setListened(false)
    setNotice(null)
  }

  const toggleMute = () => {
    if (muted) {
      setMuted(false)
      beeper.setVolume(previousVolume)
    } else {
      setPreviousVolume(beeper.volume)
      setMuted(true)
      beeper.setVolume(0)
    }
  }

  const wrongOption = result === 'wrong' && selected !== null ? scenario.options[selected] : null

  return (
    <Layout>
      <div className="mb-5 grid gap-4 sm:grid-cols-[1fr_auto] sm:items-end">
        <div>
          <span className="chip bg-brand-100 text-brand-700">Manutenção · POST e BIOS</span>
          <h2 className="mt-2 text-2xl font-black text-slate-900 sm:text-3xl">{ovaConfig.tituloCurto}</h2>
          <p className="mt-1 max-w-2xl text-sm text-slate-600">{ovaConfig.subtitulo}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <ScorePill score={score} total={SCENARIOS.length * POINTS} />
          <span className="chip bg-slate-100 text-slate-700">
            Cenários decifrados: {solvedCount}/{SCENARIOS.length}
          </span>
        </div>
      </div>

      <div className="mb-4">
        <Progress value={solvedCount} max={SCENARIOS.length} label="Cenários decifrados" />
      </div>

      {allSolved ? (
        <div className="animate-pop mb-4">
          <Card className="border-emerald-200 bg-emerald-50">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-emerald-600 text-white">
                <Trophy size={24} aria-hidden="true" />
              </span>
              <div className="flex-1">
                <p className="text-base font-extrabold text-emerald-900">Todos os cenários decifrados!</p>
                <p className="text-sm text-emerald-800">
                  Você fez {score} de {SCENARIOS.length * POINTS} pontos. Revise a tabela abaixo para fixar os códigos
                  mais usados no dia a dia.
                </p>
              </div>
              <RestartButton onClick={restart} />
            </div>
          </Card>
        </div>
      ) : null}

      <div className="grid gap-4 lg:grid-cols-[1.05fr_1fr]">
        <Card>
          <SectionTitle
            icon={<Cpu size={18} />}
            title="Bancada de testes"
            hint="Ligue o computador e escute a sequência de bipes"
          />

          <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start">
            <div className="rounded-2xl bg-slate-100 p-2 ring-1 ring-slate-200">
              <ComputerRig on={listened} beeping={beeper.playing} />
            </div>

            <div className="min-w-0 flex-1 space-y-3">
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-wide text-brand-600">
                  Cenário {index + 1} de {SCENARIOS.length}
                </p>
                <p className="text-sm font-extrabold text-slate-900">{scenario.place}</p>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">{scenario.symptom}</p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="chip bg-white text-slate-700 ring-1 ring-slate-200">
                    <Volume2 size={13} aria-hidden="true" /> Alto-falante
                  </span>
                  <span
                    className={`chip ${beeper.playing ? 'bg-amber-100 text-amber-800' : listened ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-600'}`}
                  >
                    {beeper.playing ? 'Tocando…' : listened ? 'Sequência reproduzida' : 'Aguardando'}
                  </span>
                </div>

                <div className="mt-3 flex min-h-[56px] flex-wrap items-end gap-1.5" aria-hidden="true">
                  {scenario.pattern.map((tone, i) => {
                    const active = beeper.activeStep === i
                    return (
                      <span
                        key={`${scenario.id}-${i}`}
                        className={`h-12 rounded-md transition-all duration-150 ${tone === 'long' ? 'w-14 sm:w-16' : 'w-5 sm:w-6'} ${
                          active
                            ? 'bg-amber-400 shadow-[0_0_20px_rgba(251,191,36,0.85)]'
                            : listened
                              ? 'bg-slate-300'
                              : 'bg-slate-200'
                        }`}
                      />
                    )
                  })}
                </div>

                <p className="mt-2 text-xs font-semibold text-slate-500" aria-live="polite">
                  {beeper.playing && beeper.activeStep !== null
                    ? `Tocando bipe ${beeper.activeStep + 1} de ${scenario.pattern.length} (${
                        scenario.pattern[beeper.activeStep] === 'long' ? 'longo' : 'curto'
                      }).`
                    : listened
                      ? `Padrão: ${describePattern(scenario.pattern)}.`
                      : 'Clique em "Ligar o computador" para ouvir a sequência.'}
                </p>
                <p className="mt-1 text-[11px] font-semibold text-slate-500">
                  Cada barra é um bipe; as barras maiores representam bipes longos.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <PrimaryButton onClick={powerOn} aria-label="Ligar o computador e tocar os bipes">
                  <Power size={16} aria-hidden="true" /> Ligar o computador
                </PrimaryButton>
                <GhostButton onClick={powerOn} disabled={!listened} aria-label="Repetir a sequência de bipes">
                  <Repeat size={16} aria-hidden="true" /> Repetir
                </GhostButton>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={muted ? 'Ativar som dos bipes' : 'Silenciar bipes'}
                  aria-pressed={muted}
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-slate-300 bg-white text-slate-700 transition hover:border-brand-300 hover:text-brand-700"
                >
                  {muted ? <VolumeX size={17} aria-hidden="true" /> : <Volume2 size={17} aria-hidden="true" />}
                </button>
                <label className="sr-only" htmlFor="volume-bipes">
                  Volume dos bipes
                </label>
                <input
                  id="volume-bipes"
                  type="range"
                  min={0}
                  max={100}
                  value={Math.round(beeper.volume * 100)}
                  onChange={(event) => {
                    const next = Number(event.target.value) / 100
                    if (next > 0) setMuted(false)
                    beeper.setVolume(next)
                  }}
                  className="h-2 w-full flex-1 cursor-pointer accent-brand-600"
                  aria-label="Volume dos bipes"
                  aria-valuetext={`${Math.round(beeper.volume * 100)} por cento`}
                />
                <span className="w-10 shrink-0 text-right text-xs font-bold text-slate-600">
                  {Math.round(beeper.volume * 100)}%
                </span>
              </div>

              {!beeper.supported ? (
                <Feedback status="info" title="Som indisponível">
                  Seu navegador não liberou o áudio. Use a descrição do padrão abaixo do alto-falante para continuar.
                </Feedback>
              ) : null}
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
            <p className="text-xs font-semibold text-slate-500">Use fones ou aumente o volume do dispositivo.</p>
            <RestartButton onClick={restart} />
          </div>
        </Card>

        <Card>
          <SectionTitle
            icon={<Ear size={18} />}
            title="Qual é o diagnóstico?"
            hint="Escolha a opção que explica a sequência ouvida"
          />

          <div role="radiogroup" aria-label="Opções de diagnóstico" className="space-y-2">
            {scenario.options.map((option, i) => {
              const chosen = selected === i
              const showCorrect = result === 'correct' && option.correct
              const showWrong = result === 'wrong' && chosen
              const letter = String.fromCharCode(65 + i)
              return (
                <button
                  key={option.text}
                  type="button"
                  role="radio"
                  aria-checked={chosen}
                  disabled={result === 'correct'}
                  onClick={() => choose(i)}
                  className={`flex w-full items-start gap-3 rounded-xl border p-3 text-left text-sm font-semibold transition ${
                    showCorrect
                      ? 'border-emerald-400 bg-emerald-50 text-emerald-900'
                      : showWrong
                        ? 'border-rose-400 bg-rose-50 text-rose-900'
                        : chosen
                          ? 'border-brand-500 bg-brand-50 text-brand-900 ring-2 ring-brand-200'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-brand-300 hover:bg-brand-50/60'
                  } ${result === 'correct' && !option.correct ? 'opacity-50' : ''}`}
                >
                  <span
                    className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border text-xs font-black ${
                      showCorrect
                        ? 'border-emerald-500 bg-emerald-500 text-white'
                        : showWrong
                          ? 'border-rose-500 bg-rose-500 text-white'
                          : chosen
                            ? 'border-brand-500 bg-brand-500 text-white'
                            : 'border-slate-300 bg-white text-slate-600'
                    }`}
                    aria-hidden="true"
                  >
                    {letter}
                  </span>
                  <span className="leading-snug">{option.text}</span>
                </button>
              )
            })}
          </div>

          <PrimaryButton
            onClick={confirm}
            disabled={result === 'correct'}
            className="mt-3 w-full"
            aria-label="Confirmar o diagnóstico escolhido"
          >
            <Check size={16} aria-hidden="true" /> Confirmar diagnóstico
          </PrimaryButton>

          <div className="mt-3">
            {result === 'correct' ? (
              <Feedback status="correct" title="Diagnóstico correto!">
                <p>{scenario.explanation}</p>
                <p className="mt-2 flex items-start gap-1.5 rounded-lg bg-emerald-100/70 px-2 py-1.5 font-bold text-emerald-900">
                  <Wrench size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
                  <span>
                    <span className="font-black">Ação recomendada:</span> {scenario.action}
                  </span>
                </p>
                {!allSolved ? (
                  <PrimaryButton onClick={nextScenario} className="mt-3 w-full">
                    Próximo cenário <ArrowRight size={16} aria-hidden="true" />
                  </PrimaryButton>
                ) : null}
              </Feedback>
            ) : result === 'wrong' && wrongOption ? (
              <Feedback status="wrong" title="Ainda não é essa">
                {wrongOption.feedback} Ouça de novo e compare com a tabela de referência. Acertar agora vale 5 pontos.
              </Feedback>
            ) : notice === 'listen' ? (
              <Feedback status="info" title="Primeiro, escute">
                Clique em <strong>Ligar o computador</strong> para ouvir a sequência. Depois escolha o diagnóstico.
              </Feedback>
            ) : notice === 'select' ? (
              <Feedback status="info" title="Escolha uma opção">
                Selecione uma das quatro alternativas antes de confirmar.
              </Feedback>
            ) : (
              <Hint>
                Conte os bipes: os longos e os curtos formam um código. Compare a quantidade com a tabela de referência
                abaixo.
              </Hint>
            )}
          </div>
        </Card>
      </div>

      <div className="mt-4">
        <Card>
          <SectionTitle
            icon={<Table size={18} />}
            title="Tabela de referência de bipes"
            hint="Códigos típicos de BIOS Award/AMI — podem variar conforme o fabricante"
          />
          <div className="overflow-x-auto">
            <table className="w-full min-w-[620px] border-collapse text-left text-sm">
              <thead>
                <tr className="text-[11px] uppercase tracking-wide text-slate-500">
                  <th scope="col" className="border-b border-slate-200 px-2 py-2 font-extrabold">
                    Sequência
                  </th>
                  <th scope="col" className="border-b border-slate-200 px-2 py-2 font-extrabold">
                    Significado
                  </th>
                  <th scope="col" className="border-b border-slate-200 px-2 py-2 font-extrabold">
                    Causa provável
                  </th>
                  <th scope="col" className="border-b border-slate-200 px-2 py-2 font-extrabold">
                    O que fazer
                  </th>
                </tr>
              </thead>
              <tbody>
                {REFERENCE.map((row) => (
                  <tr key={row.code} className="align-top hover:bg-slate-50">
                    <th scope="row" className="border-b border-slate-100 px-2 py-2 font-bold text-slate-900">
                      <span className="chip bg-slate-100 text-slate-700">{row.code}</span>
                    </th>
                    <td className="border-b border-slate-100 px-2 py-2 font-semibold text-slate-700">{row.meaning}</td>
                    <td className="border-b border-slate-100 px-2 py-2 text-slate-600">{row.cause}</td>
                    <td className="border-b border-slate-100 px-2 py-2 text-slate-600">{row.action}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-1 text-[11px] font-semibold text-slate-500 sm:hidden">
            Deslize a tabela para o lado para ver todas as colunas.
          </p>
          <p className="mt-3 text-xs leading-relaxed text-slate-500">
            O POST (Power-On Self-Test) é a primeira verificação que a BIOS faz ao ligar o computador. Além dos bipes,
            muitas placas-mãe atuais usam LEDs de diagnóstico ou um display de dois dígitos com o código de erro —
            consulte sempre o manual do fabricante.
          </p>
        </Card>
      </div>
    </Layout>
  )
}
