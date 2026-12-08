# Decifrador de Bipes da BIOS (POST)

**OVA 08 — Manutenção e Arquitetura de Computadores**  
Curso Técnico em Informática Integrado ao Ensino Médio — Instituto Federal do Paraná (IFPR)

[![Publicado na Vercel](https://img.shields.io/badge/Vercel-vers%C3%A3o%20publicada-000000?logo=vercel)](https://ova-08-bipes-bios-post.vercel.app)
[![Licença MIT](https://img.shields.io/badge/c%C3%B3digo-MIT-blue)](LICENSE)
[![Conteúdo CC BY-NC-SA 4.0](https://img.shields.io/badge/conte%C3%BAdo-CC%20BY--NC--SA%204.0-green)](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.pt-br)

## Resumo

Simulador sonoro e visual de sequências de bipes curtos e longos emitidos no POST, com tabela de diagnóstico para identificar o componente com falha.

O objeto é uma micro-aplicação web 100% client-side: toda a lógica roda no navegador, sem
backend, banco de dados ou APIs pagas. Basta abrir a URL publicada para usar em laboratório
ou no celular.

- **Versão publicada:** https://ova-08-bipes-bios-post.vercel.app
- **Repositório:** https://github.com/douglasou-prof/ova-08-bipes-bios-post
- **Público-alvo:** Estudantes de 14 a 17 anos (Ensino Médio Técnico)
- **Dificuldade sugerida:** Intermediária
- **Tempo estimado de atividade:** 15 a 25 minutos

## Objetivos de aprendizagem

- Compreender o papel do POST na inicialização do computador.
- Interpretar sequências de bipes como códigos de diagnóstico.
- Relacionar sintomas sonoros a componentes específicos.
- Aplicar um roteiro de diagnóstico em manutenção.

## Disciplina e conteúdos abordados

- **Disciplina principal:** Manutenção e Arquitetura de Computadores
- **Disciplinas vinculadas:** Manutenção de Computadores · Arquitetura de Computadores
- **Conteúdos:** BIOS/UEFI, POST, códigos de bipes, diagnóstico de falhas, manutenção preventiva.

## Como usar em sala de aula

### Para o professor

Reproduza os bipes sem mostrar o código e peça que a turma consulte a tabela. Depois, relacione com placas-mãe reais e a importância de documentar o modelo.

Sugestão de mediação: apresente o problema sem revelar a solução, registre no quadro as
estratégias propostas pela turma e use o feedback da ferramenta como evidência da
aprendizagem. A interface é responsiva e funciona em computadores do laboratório e em
smartphones, sem instalação.

### Para o aluno

Clique em Ligar o computador, escute a sequência e consulte a tabela para escolher o diagnóstico correto.

O botão **Reiniciar desafio** permite recomeçar a qualquer momento, sem perder o acesso à
ferramenta. O link **Sobre o OVA**, no cabeçalho, apresenta os créditos, os objetivos e a
licença.

## Tecnologias utilizadas

- React 19 + TypeScript
- Vite
- Tailwind CSS
- Lucide React (ícones)
- 100% client-side: nenhum dado é enviado a servidores

## Como rodar localmente

Pré-requisito: Node.js 20 ou superior.

```bash
npm install
npm run dev
```

O servidor de desenvolvimento abre em `http://localhost:5173`.

Para gerar a versão de produção:

```bash
npm run build
npm run preview
```

## Publicação

O projeto é publicado na Vercel e vinculado a este repositório: cada `push` na branch
`main` gera um novo deploy automático.

## Acessibilidade e responsividade

- Textos alternativos e rótulos ARIA nos controles interativos.
- Navegação por teclado nos elementos acionáveis.
- Contraste adequado e respeito à preferência `prefers-reduced-motion`.
- Layout adaptável de 320 px a monitores de laboratório.

## Créditos e autoria

- **Autor:** Douglas Barbosa Sousa — Docente EBTT, Instituto Federal do Paraná (IFPR) — Campus Assis Chateaubriand
- **Ano de publicação:** 2026
- **Categoria:** Produção Didático-Tecnológica / Objeto Virtual de Aprendizagem (OVA)
- **Contexto:** RSC III — Resolução CONSUP/IFPR nº 63/2022, item 20-n

## Licença

- **Conteúdo didático:** Creative Commons CC BY-NC-SA 4.0
- **Código-fonte:** MIT (ver arquivo [LICENSE](LICENSE))

Uso educacional livre, com atribuição ao autor e à instituição. É vedado o uso comercial
do conteúdo sem autorização.
