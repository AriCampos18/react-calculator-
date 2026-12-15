import { useState } from 'react'
import './App.css'

function App() {
  const [conta, setConta] = useState("0")
  const [resultado, setResultado] = useState("")
  const [historico, setHistorico] = useState([])

  function operacao(elemento){
    if(elemento==="%" || elemento==="*" || elemento==="/" || elemento==="+" || elemento==="-"){
      if(resultado===""){
        setResultado(conta + elemento)
      }
      else if(["%", "*", "/", "+", "-"].includes(resultado.at(-1))){
        let aux = resultado
        aux = aux + conta
        setResultado(eval(aux)+elemento)
        setHistorico([...historico, `${aux}=${eval(aux)}`])
      }
      else if(resultado[resultado.length-1]!== "="){
        setResultado(conta + elemento)
      }
      else if(resultado[resultado.length-1]=== "="){
        setResultado(conta + elemento)
      }
      setConta("")
    }
    else if(["1", "2", "3", "4", "5", "6", "7", "8", "9"].includes(elemento)){
      if(conta==="0"){
        setConta(elemento)
      }
      else{
        setConta(conta + elemento)
      }
    }
    else if(elemento==="="){
      if(resultado.at(-1) !== "="){
        let aux = resultado + conta
        setResultado(aux+"="); 
        setConta(String(eval(aux))); 
        setHistorico([...historico, `${aux}=${eval(aux)}`])
      }
      else{
        let aux = resultado.slice(0,-1).match(/[+\-*/%][\d.]+$/)?.[0]
        //resultado termina com '=', mas o Regex exige que a string termine com um número, por causa do $.
        //Por isso, o '=' deve ser removido antes de aplicar o Regex (slice(-1))
        setResultado(conta+aux+"=");
        setConta(String(eval(conta+aux)));
        setHistorico([...historico, `${conta+aux}=${eval(conta+aux)}`])
      }
    }
  }

  function mudarSinal(){
    setConta(eval(conta)*-1)
  }

  return (
    <>
      <section id="center">
        <div className="calculadora">
          <section className="resultado">
            <span className="result">{resultado}</span>
          </section>
          <section className="display">
            <span className="result">{conta}</span>
          </section>
          <section className="botoes">
            <button className="btn" onClick={() => operacao("%")}>%</button> 
            <button className="btn" onClick={() => {setConta("0")}}>CE</button>   
            <button className="btn" onClick={() => {setConta("0"); setResultado("")}}>C</button> 
            <button className="btn" onClick={() => setConta(conta.slice(0, -1))}>DEL</button> 
            <button className="btn" onClick={() =>  operacao("7")}>7</button>
            <button className="btn" onClick={() =>  operacao("8")}>8</button>
            <button className="btn" onClick={() =>  operacao("9")}>9</button>
            <button className="btn" onClick={() => operacao("/")}>/</button>   
            <button className="btn" onClick={() =>  operacao("4")}>4</button>
            <button className="btn" onClick={() =>  operacao("5")}>5</button>
            <button className="btn" onClick={() =>  operacao("6")}>6</button>
            <button className="btn" onClick={() => operacao("*")}>*</button> 
            <button className="btn" onClick={() =>  operacao("1")}>1</button>
            <button className="btn" onClick={() =>  operacao("2")}>2</button>
            <button className="btn" onClick={() =>  operacao("3")}>3</button>
            <button className="btn" onClick={() => operacao("-")}>-</button> 
            <button className="btn" onClick={mudarSinal}>+/-</button>
            <button className="btn" onClick={() => setConta(conta + "0")}>0</button>
            <button className="btn" onClick={() => setConta(conta + ".")}>.</button>
            <button className="btn" onClick={() => operacao("+")}>+</button>
            <button className="btn btn-equal" onClick={() => operacao("=")}>=</button>
          </section>
        </div>
        <div className="historico">
          <h4>Histórico</h4>
          <span>{historico.join("\n")}</span>
        </div>
      </section>

      <div className="ticks"></div>
      <div className="ticks"></div>
    </>
  )
}

export default App
