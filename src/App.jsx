import React from 'react'
import { useState, useEffect } from 'react'
import Tours from './components/Tours';
import Loading from './components/Loading'

const url = 'https://www.course-api.com/react-tours-project'

const App = () => {
  const [tours, setTour] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const removeTours = (id) => {
    const newTour = tours.filter((tour) => tour.id !== id)
    setTour(newTour)
  }

  const fetchTours = async () => {
    setIsLoading(true)
    try {
      const response = await fetch(url)
      const data = await response.json();
      // console.log(data)
      setTour(data)
    } catch (err) {
      console.log(err)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchTours()
  }, [])


  if (isLoading) {
    return <main>
      <Loading />
    </main>
  }


  if(tours.length == 0){
    return <main>
      <h4>No tours left</h4>
      <button type='button' onClick={()=>fetchTours()} className='btn'>Refresh data</button>
    </main>
  }


  return (
    <div>
      <Tours tours={tours} removeTours={removeTours} />
    </div>
  )
}

export default App
