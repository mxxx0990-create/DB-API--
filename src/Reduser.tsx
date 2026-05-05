// import { useReducer } from "react";


// type Num = {
//     num: number
// }


// function counterReduser(state: Num, action: Num){
//     switch(action.type){
//         case 'pilus': return state + 1;
//         case 'minus': return state - 1;
//         default: return state
//     }
// }

// function Counter() {

//     const [state, dispatch] = useReducer(counterReduser, 0);
     

//     return (
//         <>
        
//         <h3>{state}</h3>
//         <button onClick={() => dispatch({type: 'pilus'})}>+</button>
//         <button onClick={() => dispatch({type: 'minus'})}>-</button>
        
        
//         </>
//     )
// }

// export default Counter


import { useReducer } from "react"


// 1. Описываем, как выглядит наш объект данных (State)
// interface State {
//   fontSize: number;
//   color: string;
// }

// // 2. Описываем все возможные команды (Action)
// // Это называется Union Type — TS теперь знает только эти типы
// type Action = 
//   | { type: 'Grow' } 
//   | { type: 'SetRed' } 
//   | { type: 'SetBlue' }
//   | { type: 'Reset' };

// // 3. Редьюсер с типами
// function textReducer(state: State, action: Action): State {
//   switch (action.type) {
//     case 'Grow':
//       return { ...state, fontSize: state.fontSize + 2 };
//     case 'SetRed':
//       return { ...state, color: 'red' };
//     case 'SetBlue':
//       return { ...state, color: 'blue' };
//     case 'Reset':
//       return { fontSize: 16, color: 'black' };
//     default:
//       return state;
//   }
// }

// export function TextChange() {
//   // Передаем интерфейс State в useReducer
//   const [state, dispatch] = useReducer(textReducer, { fontSize: 16, color: 'black' });

//   return (
//     <>
//       {/* Теперь мы используем state.color и state.fontSize */}
//       <h1 style={{ fontSize: state.fontSize, color: state.color }}>
//         Размер шрифта: {state.fontSize}px
//       </h1>
      
//       <button onClick={() => dispatch({ type: 'Grow' })}>Увеличить текст</button>
//       <button onClick={() => dispatch({ type: 'SetRed' })}>Красный</button>
//       <button onClick={() => dispatch({ type: 'SetBlue' })}>Синий</button>
//       <button onClick={() => dispatch({ type: 'Reset' })}>Сброс</button>
//     </>
//   );
// }


// interface User {
//     name: string;
//     lavel: number;
//     isOnline: boolean
// }
// type ForUser = 
// | 'Set_Name'
// | 'Set_Lavel'
// | 'Set_Online'


// function ChangeUSer(state: User, action: ForUser) {
//     switch(action.type) {
//         case 'Set_Name':
//             return {...state, name: "Max"}
//         case 'Set_Lavel': 
//             return {...state, lavel: 2}
//         case 'Set_Online' {...state Online: !state.isOnline}

//     }
// }

// function Lavel() {

//     const [state, dispatch] = useReducer(ChangeUSer, {name: "Player", level: 1, isOnline: false})

//     return(
//         <>
//         <h3>{state.name}</h3>
//         <p>{state.lavel}</p>
//         <p>{state.isOnline}</p>

//         <button onClick={() dispatch({})}>
        
//         </>
//     )
// }


type Action = 
    |{type: 'Chang_Input', payload: string}
    |{type: 'Add_Tasks'}



interface State {
    id: number;
    text: string
    tasks: string[]
    
}

function MyState(state: State, action: Action) {
    switch(action.type) {
        case 'Chang_Input':
            return {...state, text: action.payload};
        case 'Add_Tasks':
            return {
                ...state, tasks: [...state.tasks, state.text],
                text: ''
            }
    
    }
}

function Inputer() {

    const [state, dispatch] = useReducer(MyState, {text: "", id: 0, tasks: []});

    return(
        <>
        <input 
        type="text"
        value={state.text}
        onChange={(e) => dispatch({type: 'Chang_Input', payload: e.target.value})}/>

        <button onClick={() => dispatch({type: 'Add_Tasks'})}>Click</button>

        {
            state.tasks.map((item, index) => (
                <div key={index}>
                    {item}
                </div>
            ))
        }
        </>
    )
}