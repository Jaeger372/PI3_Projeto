import react from './react.js'
import javascript from './javascript.js'
import typescript from './typescript.js'
import htmlcss from './htmlcss.js'
import nodejs from './nodejs.js'
import sql from './sql.js'
import mobile from './mobile.js'
import webdesign from './webdesign.js'
import conteudos from './conteudos.js'
import seguranca from './seguranca.js'
import marketing from './marketing.js'
import fullstack from './fullstack.js'
import games from './games.js'
import gamedesign from './gamedesign.js'
import graficos from './graficos.js'
import python from './python.js'
import algoritmos from './algoritmos.js'
import cpp from './cpp.js'
import java from './java.js'
import csharp from './csharp.js'
import git from './git.js'
import linux from './linux.js'
import redes from './redes.js'
import devops from './devops.js'
import dados from './dados.js'
import hardware from './hardware.js'
import agile from './agile.js'
import blockchain from './blockchain.js'
import testes from './testes.js'
import arquitetura from './arquitetura.js'

export const BANCO = {
  react,
  javascript,
  typescript,
  htmlcss,
  nodejs,
  sql,
  mobile,
  webdesign,
  conteudos,
  seguranca,
  marketing,
  fullstack,
  games,
  gamedesign,
  graficos,
  python,
  algoritmos,
  cpp,
  java,
  csharp,
  git,
  linux,
  redes,
  devops,
  dados,
  hardware,
  agile,
  blockchain,
  testes,
  arquitetura
}

export function getBank(subjectId) {
  return BANCO[subjectId] || null
}
