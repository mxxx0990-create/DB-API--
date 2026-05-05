// import { useState } from "react"

// // interface IDisplayer {
// //   showText: (text: string) => void;
// // }

// // interface ISearcher {

// //   search: (query: string, items: string[]) => string[];
// // }

// function Implement() {

//     const MY_TASKS = ["Купить хлеб", "Выучить TypeScript", "Покормить кота", "Сделать ТЗ"];

//     const [inp, setInp] = useState("")
//     const [mode, setMode] = useState<"display" | "serch">("display")
//     const [filteredTasks, setFilteredTasks] = useState<string[]>([])


//     const showText = (text: string) => {
//         console.log("777", text)
//     }

//     const serch = (query: string, item: string[]): string[] => {
//         return item.filter(items => items.toLowerCase().includes(query.toLowerCase()))
//     }

//     const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//         const value = e.target.value
//         setInp(value)

//         if (value.startsWith("echo")) {
//             setMode('serch')
//             const query = value.replace("echo ", "")
//             const results = serch(query, MY_TASKS)
//             setFilteredTasks(results)
//         } else {
//             setMode('display')
//             showText(value)
//         }
//     }

//     return (
//         <>
//             <div style={{ padding: '20px', border: '1px solid #ccc' }}>
//                 <h3>{mode === 'display' ? '📝 Печать' : '🔍 Поиск задач'}</h3>

//                 <input
//                     value={inp}
//                     onChange={handleChange}
//                     placeholder="Введите текст или 'echo имя_задачи'..."
//                     style={{ width: '300px', padding: '10px' }} />

//                     {
//                         mode === 'serch' && (
//                             <ul>
//                                 {filteredTasks.length === 0 && <li>Ничего не найдено</li>}
//                             </ul>
//                         )
//                     }

//                     {
//                         mode === 'display' && <p>Вы ввели: {inp}</p>
//                     }
//             </div>
//         </>
//     )


// }

// export default Implement

import React from 'react';

// 1. Описываем правила (Контракты)
interface IDisplayer {
  showText(text: string): void;
}

interface ISearcher {
  search(query: string): string[];
}

// 2. Реализуем КЛАСС, который ОБЯЗАН соблюдать эти правила
// Если мы забудем написать метод search, TS выдаст ошибку!


class InputLogic implements IDisplayer, ISearcher {
  tasks = ["Купить хлеб", "Выучить TS", "Покормить кота"];

  // Обязательный метод из IDisplayer
  showText(text: string) {
    console.log("Логика отображения:", text);
  }

  // Обязательный метод из ISearcher
  search(query: string): string[] {
    return this.tasks.filter(t => t.toLowerCase().includes(query.toLowerCase()));
  }
}

// 3. Используем этот класс в React

function SmartInput() {
  // Создаем объект нашей логики
  const logic = new InputLogic(); 
  
  const [results, setResults] = React.useState<string[]>([]);

  const handleInput = (val: string) => {
    if (val.startsWith("echo ")) {
      const query = val.replace("echo ", "");
      // Мы уверены, что метод search существует, т.к. есть implements
      setResults(logic.search(query));
    } else {
      logic.showText(val);
      setResults([]);
    }
  };

  return (
    <div>
      <input onChange={(e) => handleInput(e.target.value)} placeholder="echo ..." />
      <ul>
        {results.map(r => <li key={r}>{r}</li>)}
      </ul>
    </div>
  );
};

export default SmartInput