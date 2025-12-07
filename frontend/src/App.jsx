import React, { useState, useEffect, useRef } from 'react';
import ConsoleInterface from './components/ConsoleInterface';
import { QuizMasterSquad } from './engine/QuizMasterSquad';

function App() {
  const [output, setOutput] = useState([]);
  const quizMasterRef = useRef(null);

  useEffect(() => {
    if (!quizMasterRef.current) {
      quizMasterRef.current = new QuizMasterSquad();
      const initialLines = quizMasterRef.current.start();
      setOutput(initialLines);

      
      fetch('http://localhost:3001/api/seed', { method: 'POST' })
        .then(() => console.log("DB seeded if empty"))
        .catch(e => console.error("Seed failed", e));
    }
  }, []);

  const handleInput = async (input) => {
   
    const newOutput = [...output, `guest@quizmaster:~$ ${input}`];
    setOutput(newOutput); 

    if (quizMasterRef.current) {
      const responseLines = await quizMasterRef.current.handleInput(input);
      

      const resolvedLines = await Promise.resolve(responseLines);
      setOutput([...newOutput, ...resolvedLines]);
    }
  };

  return (
    <div className="bg-[#1e1e2e] min-h-screen">
      <ConsoleInterface output={output} onInput={handleInput} />
    </div>
  );
}

export default App;
