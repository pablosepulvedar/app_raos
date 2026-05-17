import { useEffect } from 'react'
import { supabase } from './lib/supabase'

function App() {

  useEffect(() => {

    const probarConexion = async () => {

      const { data, error } = await supabase.auth.getSession()

      console.log('DATA:', data)
      console.log('ERROR:', error)

    }

    probarConexion()

  }, [])

  return (
    <div>
      <h1>RAOS App</h1>
    </div>
  )
}

export default App