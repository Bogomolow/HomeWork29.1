
import { useDispatch, useSelector } from 'react-redux'
import './App.css'
import { DECREMENT, INCREMENT } from './store/actions.js';

function App() {
    
      
    const counter = useSelector(state => state.counter)
    const dispatch = useDispatch();
   

    return(
        <div>
            {counter}

            <button onClick={()=> dispatch({type: INCREMENT})}>+</button>
            <button onClick={()=> dispatch({type: DECREMENT})}>-</button>


        </div>


    )
   

}

export default App
