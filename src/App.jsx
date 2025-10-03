import { useState } from 'react'
import './App.css'
import GridCell from './components/GridCell'

function App() {
  const [order, setOrder]= useState([]) 
  const [isDeactivating, setIsDeactivating] = useState(false)
  const config = [
    [1,1,1],
    [1,0,1],
    [1,1,1]
  ]

  const activateCell = (index) => {
    const newOrder = [...order, index]
    setOrder(newOrder)
    if(newOrder.length === config.flat(1).filter(Boolean).length) {
      deactivateGridCell()
    }
  }

  const deactivateGridCell = () => {
    setIsDeactivating(true)
    const gridTimer = setInterval(() => {
      setOrder((originalOrder) => {
        const newOrder = originalOrder.slice()
        newOrder.pop()

        if(newOrder.length === 0){
          clearInterval(gridTimer)
          setIsDeactivating(false)
        }
        return newOrder
      })
    }, 300)
  }

  return (
    <>
      <div className="grid-light-main-con">
        <div className='title'>GRID LIGHTS</div>
        <div className='grid-con'>
          <div className="grid-wrapper">
            <div className='grid' style={{
              gridTemplateColumns:`repeat(${config[0].length}, 1fr)`
            }}>
              {config.flat(1).map((val, index) => (
                val ? <GridCell 
                  key={index}
                  label = {`Cell ${index}`}
                  filled={order.includes(index)}
                  onClick={() => activateCell(index)}
                  isDisabled={order.includes(index) || isDeactivating}
                /> : <span key={index}/>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
