import { useEffect } from 'react'
import { supabase } from './lib/supabase'

function App() {
  useEffect(() => {
    supabase
    .from('servicos')
    .select('*')
    .then(({ data, error }) => {
      console.log('dados', data)
      console.log('erro', error)
     })
  }, [])

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100 flex items-center justify-center">
      <h1 className="text-4xl font-bold">Agenda Serviços</h1>
    </main>
  )
}
export default App
