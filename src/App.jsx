
import './App.css'
import { useState } from 'react'
import UserCard from './components/UserCard'


//usestate -> estado do react 
//Estado -> Super variavel
//N fica carregando por nada e nem a tela toda

function App() {

  const [name, setName] = useState()
  const [email, setEmail] = useState()
  const [age, setAge] = useState()
  const [users, setUsers] = useState([])
  //tem dois estados, a variavel em si(name), e o setNam que coloca o valor dentro da variavel
  //a propriedade nao pode ser utilizada sem o onchange

  function handleSubmit(event){
    //previne que reinicie a tela -> direto do js
    event.preventDefault() //oq mais importa é o target -> possui o value
    const newUsers = {
      id: Date.now(),
      name, 
      email,
      age
    }
    //guardo todos os usuarios dentro de users
    setUsers([...users, newUsers])
    // ... / spread operator (manter todo mundo q ja tinha, e adiciona o novo usuario)
  }


  return (
    <>
      <div className='app'>
        <h1>Cadastro de usuários</h1>
      {/* Acao - Vai fazer algo quando acontecer algum evento */}
        <form onSubmit={handleSubmit}>
          <input placeholder='Nome'
          type='text'
          value={name}
          onChange={event => setName(event.target.value)}
          ></input>
          <input placeholder='E-mail' type='email' value={email} onChange={event => setEmail(event.value)}></input>
          <input placeholder='Idade' type='number' value={age} onChange={event => setAge(event.value)}></input>

          <button type='submit'>Cadastrar</button>
        </form>
        <div className='user-list'>

          {users.map( (user) => (
              <UserCard key={user.id} user={user}/>
          ))}
 
        </div>
      </div>
    </>
  )
}

export default App
