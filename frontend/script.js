const getTrips = async () => {
  try{
    const response = await fetch('http:/localhost:3333/trips')
    const data = await response.json()
    return data
  } catch(error){
    console.error('Erro ao buscar /trips', error)
  }
}

const postTrip = async (trip) =>{
  try{
    const response = await fetch('http://localhost:3333/trip', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(trip)
    })

    const data = await response.json()
    console.log('Trip criada com sucesso', data)
  } catch(error){
    console.error('Erro ao tentar gravar nova trip', error)
  }
}

const formatador = (data) => {
  return{
    dia: {
      numerico: dayjs(data).format('DD'),
      semana: {
        curto: dayjs(data).format('ddd'),
        longo: dayjs(data).format('dddd'),
      }
    },
    mes: dayjs(data).format('MMMM'),
    hora: dayjs(data).format('HH:mm')
  }
}

atividades = []

const criarItemDeAtividade = (atividade) => {

  let input = `<input onchange="concluirAtividade(event)" value ="${atividade.id}" type="checkbox" `
  atividade.finalizada ? input += 'checked' : input += '>' 

  const formatar = formatador(atividade.starts_at)

  return `
  <div class="card-bg">
    ${input}
    
    <p class="active">&#128077;</p>
    <p class="inactive">&#128078;</p>

    <span>${atividade.destination}</span>

    <time class="short">
      ${formatar.dia.semana.curto}.
      ${formatar.dia.numerico} <br>
      ${formatar.hora}
    </time>

    <time class="full">
      ${formatar.dia.semana.longo},
      dia ${formatar.dia.numerico}
      de ${formatar.mes}
      ás ${formatar.hora}h
    </time>
  </div>
  `
}

const atualizarListaDeAtividades = async () => {
  const trips = await getTrips()

  const section = document.querySelector('section')
  section.innerHTML = ''
  
  for(let trip of trips){
    console.log(trip)
    section.innerHTML += criarItemDeAtividade(trip)
  }

  if(trips.length == 0){
    section.innerHTML = `<p>Nenhuma atividade cadastrada.</p>`
  }
}

atualizarListaDeAtividades()

const salvarAtividade = (event) => {
  event.preventDefault()
  const dadosDoFormulario = new FormData(event.target)

  const nome = dadosDoFormulario.get('atividade')
  const dia = dadosDoFormulario.get('dia')
  const hora = dadosDoFormulario.get('hora') 
  let data = `${dia} ${hora}`

  const novaTrip = {
    destination: nome,
    starts_at: new Date(String(data)), 
    ends_at: new Date(String(data) + 60*60*1000)
  }
  
  postTrip(novaTrip)
  atualizarListaDeAtividades()
}

const criarDiasSelecao = () => {
  const dias = [
    "2025-01-01",
    "2025-01-02",
    "2025-01-03",
    "2025-01-04",
    "2025-01-05",
    "2025-01-06"
  ]

  let diasSelecao = ''

  const selector = document.querySelector('select[name="dia"]')

  for(let dia of dias){
    const formatar = formatador(dia)
    const diaFormatado = `${formatar.dia.numerico} de ${formatar.mes}`
    diasSelecao += `<option value="${dia}">${diaFormatado}</option>`
  }

  selector.innerHTML += diasSelecao

}

criarDiasSelecao()

const criarHorasSelecao = () => {
  let horasDisponiveis = ''

  for(let i = 6; i< 23; i++){
    horasDisponiveis += `<option value="${i}:00">${i}:00</option>`
    horasDisponiveis += `<option value="${i}:30">${i}:30</option>`
  }

  document.querySelector("select[name=hora]").innerHTML = horasDisponiveis
}

criarHorasSelecao()

concluirAtividade = (event) => {
  const input = event.target
  const dataDesteInput = input.value
  
  const atividade = atividades.find((atividade) => {
    return atividade.data == dataDesteInput
  })

  if(!atividade){
    return 
  }

  atividade.finalizada = !atividade.finalizada
}