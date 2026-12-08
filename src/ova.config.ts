export type OvaConfig = {
  numero: number
  slug: string
  titulo: string
  tituloCurto: string
  subtitulo: string
  disciplina: string
  disciplinasVinculadas: string[]
  descricao: string
  objetivos: string[]
  publico: string
  categoria: string
  autor: {
    nome: string
    cargo: string
    instituicao: string
    campus: string
  }
  ano: number
  licencaConteudo: string
  licencaCodigo: string
  repoUrl: string
}

export const ovaConfig: OvaConfig = {
  numero: 8,
  slug: "ova-08-bipes-bios-post",
  titulo: "Decifrador de Bipes da BIOS (POST)",
  tituloCurto: "Bipes da BIOS",
  subtitulo: "Ouça as sequências de bipes e diagnostique o componente com falha.",
  disciplina: "Manutenção e Arquitetura de Computadores",
  disciplinasVinculadas: ["Manutenção de Computadores", "Arquitetura de Computadores"],
  descricao:
    "Simulador sonoro e visual de sequências de bipes curtos e longos emitidos no POST, com tabela de diagnóstico para identificar o componente com falha.",
  objetivos: [
    "Compreender o papel do POST na inicialização do computador.",
    "Interpretar sequências de bipes como códigos de diagnóstico.",
    "Relacionar sintomas sonoros a componentes específicos.",
    "Aplicar um roteiro de diagnóstico em manutenção.",
  ],
  publico: 'Estudantes de 14 a 17 anos (Ensino Médio Técnico)',
  categoria: 'Produção Didático-Tecnológica / Objeto Virtual de Aprendizagem (OVA)',
  autor: {
    nome: "Douglas Barbosa Sousa",
    cargo: "Docente EBTT",
    instituicao: "Instituto Federal do Paraná (IFPR)",
    campus: "Campus Assis Chateaubriand",
  },
  ano: 2026,
  licencaConteudo: 'Creative Commons CC BY-NC-SA 4.0',
  licencaCodigo: 'MIT',
  repoUrl: "https://github.com/douglasou-prof/ova-08-bipes-bios-post",
}
